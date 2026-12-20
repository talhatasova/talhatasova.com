terraform {
  required_version = ">= 1.10"

  required_providers {
    aws        = { source = "hashicorp/aws", version = "~> 6.0" }
    archive    = { source = "hashicorp/archive", version = "~> 2.7" }
    cloudflare = { source = "cloudflare/cloudflare", version = "~> 5.0" }
  }

  # Created by infra/bootstrap. use_lockfile = S3-native state locking (no DynamoDB lock table).
  backend "s3" {
    bucket       = "talhatasova-tfstate-151110387724"
    key          = "talhatasova.com/terraform.tfstate"
    region       = "eu-north-1"
    use_lockfile = true
    encrypt      = true
  }
}

locals {
  domain = "talhatasova.com"
  # GitHub immutable OIDC subject (owner@id/repo@id): a deleted-and-recreated repo with the
  # same name can't assume our roles. From: gh api repos/<repo>/actions/oidc/customization/sub
  github_sub_prefix = "repo:talhatasova@60284239/talhatasova.com@1504909324"
  tags              = { Project = "talhatasova.com", ManagedBy = "terraform" }
}

# Project Region: every regional resource lives here.
provider "aws" {
  region = "eu-north-1"
  default_tags { tags = local.tags }
}

# CloudFront only accepts ACM certificates from us-east-1 (allowed for global services).
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"
  default_tags { tags = local.tags }
}

# Reads CLOUDFLARE_API_TOKEN from the environment (see tf.ps1 / CI secret).
provider "cloudflare" {}

data "aws_caller_identity" "current" {}
