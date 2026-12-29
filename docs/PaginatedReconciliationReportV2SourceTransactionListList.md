# PaginatedReconciliationReportV2SourceTransactionListList


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**count** | **number** |  | [default to undefined]
**next** | **string** |  | [optional] [default to undefined]
**previous** | **string** |  | [optional] [default to undefined]
**results** | [**Array&lt;ReconciliationReportV2SourceTransactionList&gt;**](ReconciliationReportV2SourceTransactionList.md) |  | [default to undefined]
**paginationMode** | [**PaginationModeEnum**](PaginationModeEnum.md) | &#x60;cursor&#x60; when the page was served by cursor paging. When &#x60;cursor&#x60; was sent but the sort can\&#39;t be paged by cursor, the page is served by offset paging and this is &#x60;offset&#x60;, with the reason in &#x60;pagination_mode_reason&#x60;. Accounts where this is still rolling out get neither field on such a page. | [optional] [default to undefined]
**paginationModeReason** | **string** | Why a page requested with &#x60;cursor&#x60; was served by offset paging. | [optional] [default to undefined]
**isTruncated** | **boolean** | Whether &#x60;count&#x60; is larger than this page. Use &#x60;next&#x60;, not this, to decide whether to keep paging. | [default to undefined]
**truncationMessage** | **string** | Present when &#x60;is_truncated&#x60; is true. | [optional] [default to undefined]

## Example

```typescript
import { PaginatedReconciliationReportV2SourceTransactionListList } from 'campfire-typescript-sdk';

const instance: PaginatedReconciliationReportV2SourceTransactionListList = {
    count,
    next,
    previous,
    results,
    paginationMode,
    paginationModeReason,
    isTruncated,
    truncationMessage,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
