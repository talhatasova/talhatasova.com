# DNS stays on Cloudflare: the domain is registered with Cloudflare Registrar, which requires
# Cloudflare nameservers. Records are managed here. MX/SPF/DKIM (Email Routing) are left untouched.
# proxied = false everywhere: CloudFront is the CDN; a second proxy in front would break TLS/caching.

data "cloudflare_zone" "main" {
  filter = { name = local.domain }
}

resource "cloudflare_dns_record" "acm_validation" {
  for_each = {
    for o in aws_acm_certificate.site.domain_validation_options : o.domain_name => o
  }
  zone_id = data.cloudflare_zone.main.zone_id
  name    = trimsuffix(each.value.resource_record_name, ".")
  type    = each.value.resource_record_type
  content = trimsuffix(each.value.resource_record_value, ".")
  ttl     = 60
  proxied = false
}

# Apex CNAME works on Cloudflare via CNAME flattening.
resource "cloudflare_dns_record" "site" {
  for_each = toset([local.domain, "www.${local.domain}"])
  zone_id  = data.cloudflare_zone.main.zone_id
  name     = each.value
  type     = "CNAME"
  content  = aws_cloudfront_distribution.site.domain_name
  ttl      = 300
  proxied  = false
}
