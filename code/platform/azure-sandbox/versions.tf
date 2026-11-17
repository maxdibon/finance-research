# The sandbox on public Azure for the MVP day (FS-929, FS-932).
# OpenTofu, not Terraform: Terraform moved to the Business Source License
# in 2023, the licence we already declined for Vault (technology register).

terraform {
  required_version = ">= 1.8.0" # OpenTofu 1.8 or later

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.20"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }

  # The sandbox keeps its own state in the storage account it made, beside
  # the state of the later modules (the MVP's network and cluster), never
  # in git and no longer on one machine (FS-1213). Signed into with Entra:
  # the account has no keys. The values come from sandbox.auto.tfvars,
  # which OpenTofu reads before it opens the backend.
  #
  # Building a sandbox from nothing: the account does not exist yet, so
  # take this block out for the first apply, then put it back and run
  # tofu init -migrate-state (the README).
  backend "azurerm" {
    subscription_id      = var.subscription_id
    resource_group_name  = "rg-tfstate"
    storage_account_name = var.state_storage_account
    container_name       = "tfstate"
    key                  = "sandbox.tfstate"
    use_azuread_auth     = true
  }
}

provider "azurerm" {
  subscription_id = var.subscription_id

  # The state's storage account has its access keys turned off, so the
  # provider must reach it as the signed-in person, through Entra. Without
  # this the first apply made the account and then failed waiting for it,
  # refused with "Key based authentication is not permitted" (FS-1213).
  storage_use_azuread = true

  features {
    resource_group {
      # The day's sandboxes are thrown away whole at the end.
      prevent_deletion_if_contains_resources = false
    }
  }
}
