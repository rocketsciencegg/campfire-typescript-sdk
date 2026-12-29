# Changelog

## 6.0.0

Campfire's spec moved to `info.version` 2.0.0. 423 operations (was 417): 6 added, none removed.

### Breaking

- **Request bodies have their own types.** Campfire's spec now separates what you send from what you get back. `Contract` is still the response; the body is `ContractRequest`. The same goes for the other models you write (`VendorRequest`, `AccountingInvoiceRequest`, `DepartmentRequest`, ...), `PatchedContract` is now `PatchedContractRequest`, and `BulkVendorSearch` is now `BulkVendorSearchRequest`. Read-only fields are gone from these types.
- **The body parameter is renamed with its type.** `createContract({ contract })` is now `createContract({ contractRequest })`.
- **More bodies are optional.** Many required fields in the old types were read-only ones. Without them, some bodies have no required field left, so `createContract()`, `createProduct()`, `coaApiEntityCreate()` and others now compile without a body.
- **A write can answer `202` with a `DraftQueue` instead of the record**, when Campfire sends the change to a reviewer. The spec documents it for most creates, updates, voids and deletes, but not for all (`createContract` has none). The types only show one success response: creates and updates are typed as the record, and most deletes as `DraftQueue` although a delete that happens at once answers `204` with no body. Check `response.status`.
- **Same method name, different endpoint:** `coaApiV1BillRetrieve` used to list bills and now gets one bill. The list is `coaApiV1BillList`. `coaApiV1BillRetrieve2` is gone.
- `caApiUserCurrencyWithRateRetrieve` is now `caApiUserCurrencyWithRateList`.
- The `customer` field is gone from every response. Among others, `AccountingInvoice` also loses `department`, `department_name`, `tags`, `revenue_transactions`, `revenue_contract_invoice`, `revenue_contract_link` and `counterparty_entity`; `Contract` loses `prepaid_commits`; `ChartTransaction` loses `tax_rate`; lines lose the id of their parent document.
- Many computed response fields (names, totals, `last_modified_at`, `is_deleted`) are now optional, nullable, or both.
- `Contract.tags` is an array (was a string) and `Contract.is_deleted` is a boolean (was a string).
- `coaApiJournalEntryList` returns `PaginatedJournalEntryListItemList` (was `PaginatedJournalEntryList`), and `previewChartTransactionMerge` returns `MergePreview` (was `JournalEntry`).

### Added

- `cursor` pagination on the largest lists (vendors, customers, contracts, invoices, credit memos, journal entries, ...) and `skip_count` on most lists. Many lists also return `pagination_mode`, `is_truncated` and `truncation_message`.
- Invoice list filters `include_deleted`, `last_modified_at__gte`, `last_modified_at__lte` and `contract_linked`; contract list filter `parent_client`.
- Check signatures for bank accounts (get, create, delete), `getInvoicePdf`, the transaction match review page, and `getChartTransactionTransferCounterpart`.
- Response types for about 45 methods that returned `void`.
- OAuth app tokens: set `Configuration.accessToken`. API keys work as before with `Configuration.apiKey`.
