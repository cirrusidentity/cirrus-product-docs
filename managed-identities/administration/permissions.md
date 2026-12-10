---
title: IDAdmin Permissions
description: Granular access for IDAdmin.
---

IDAdmin offers a number of different permission levels, each of which grant access to particular functions. 

## Permissions Matrix

| Permission Name | Description | Example IT Tier |
|---|---|---|
| `admin-all` | All permissions, including ones introduced in the future. | Tier 3 |
| `obid-manage` | Manage any OrgBrandedID credentials associated with an identity. | All |
| `read` | Read-only for all identities. Needed for `obid-manage`. | All |
| `write` | Modify all identities. | Tier 2, 3 |
| `delete` | Delete any identity. | Tier 2, 3 |
| `consolidate` | Ability to use "consolidate" feature. | Tier 3 |

:::info Transitive Permissions
Granting `consolidate` auto-grants `write`. Other permissions may become transitive; we will note those here.
:::
