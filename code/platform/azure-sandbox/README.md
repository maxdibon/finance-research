# The Azure sandbox for the MVP day

OpenTofu that sets up the sandbox on public Azure for building the MVP
(FS-929, FS-932). It moves to the `platform` repository once that exists
(the GitHub spec, §6).

**Made-up data only.** Public Azure has no region in Kenya, so nothing
real goes here: no customer, borrower or staff data (rules, 1; privacy,
"In Kenya"). Production stays in Kenya, on Liquid's Azure Stack.

## What it makes

| Resource group | For | Who may change it |
|---|---|---|
| `rg-sbx-` and a handle, one each | Deploying a component alone: Fineract, Keycloak, Odoo, a Daraja test, a configuration check | Its owner |
| `rg-ws-` and a workstream: platform, core, money, back-office, delivery | Trying components together within a workstream | The workstream's members |
| `rg-mvp` | The MVP environment, where everything is stitched together through Flux | The platform workstream |
| `rg-tfstate` | The state of the modules that build the MVP, in a storage account signed into with Entra, versioned | The platform workstream |

Everyone reads every group. Every resource is tagged with its owner and
workstream, so the cost view says who runs what. A policy keeps all of it
in one region (South Africa North by default). Every group has a budget,
alerting at 50%, 80% and 100%.

## Before running it

- An Azure subscription for the sandbox, `dibon-fin-sandbox`, holding nothing
  else: two of its rules bind the whole subscription (everyone reads
  every group; one region only), so anything else kept there would be
  read by the team and held to that region. Each person in its Entra
  directory (a guest invitation is enough).
- OpenTofu 1.8 or later (opentofu.org) and the Azure CLI, on the machine
  that runs it.
- `az login`, as someone who may assign roles on the subscription (an
  Owner, or User Access Administrator with Contributor). Claude never
  signs in for anyone.
- A file `sandbox.auto.tfvars`, from the example beside this README:
  the subscription, the team lead's email, and each person's handle,
  Entra object id, workstream and email. Git ignores it.

## Running it

```
tofu init
tofu plan     # read it: what will be made, and who may change what
tofu apply
```

The output names each group, and where the MVP's own modules keep their
state.

**Keep OpenTofu's own folder outside the repository.** Set `TF_DATA_DIR`
to a folder elsewhere before `tofu init`, in every shell that runs it.
Left beside the code, the provider it downloads brings Markdown files
large enough to fail this repository's markup check, though git ignores
them.

## At the end of the day

Set `sandboxes = false` in `sandbox.auto.tfvars`, then `tofu apply`:
every personal and workstream group goes, with whatever is in it; the MVP
environment and the state stay. `tofu destroy` removes everything, the
storage that holds the sandbox's own state included: it ends with
nothing left to read, so use it only to close the sandbox for good.

## Adding a person

Add their line to `people`, then `tofu apply`.

## Where it stands

- Applied on 16 November 2026 in `dibon-fin-sandbox`, under OpenTofu
  1.13.9, with one person, the team lead: eight resource groups, seven
  budgets, the one-region policy, the state's storage and his roles. A
  plan run afterwards reports no changes. The rest of the team is not in
  it yet: add each person as they are invited.
- The first apply stopped at the state's storage account, which has its
  access keys turned off: the provider made it, then could not reach it.
  `storage_use_azuread = true` in the provider (versions.tf) settles it.
- A budget warns by email; it does not stop spending. On a pay-as-you-go
  subscription nothing else does.
- Its own state is in `rg-tfstate` since 17 November 2026, moved there
  by `tofu init -migrate-state`: the backend in versions.tf, signed into
  with Entra. Whoever runs the sandbox needs the platform workstream's
  role on that storage, and the account's name in their
  `sandbox.auto.tfvars` (`state_storage_account`).
- Building a sandbox from nothing, in another subscription: its storage
  does not exist yet, so take the backend block out of versions.tf for
  the first apply, then put it back and run `tofu init -migrate-state`.
