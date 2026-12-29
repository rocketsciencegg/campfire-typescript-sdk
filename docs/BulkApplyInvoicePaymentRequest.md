# BulkApplyInvoicePaymentRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**transactionId** | **number** |  | [default to undefined]
**invoiceIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**filters** | [**BulkApplyInvoicePaymentFiltersRequest**](BulkApplyInvoicePaymentFiltersRequest.md) |  | [optional] [default to undefined]

## Example

```typescript
import { BulkApplyInvoicePaymentRequest } from 'campfire-typescript-sdk';

const instance: BulkApplyInvoicePaymentRequest = {
    transactionId,
    invoiceIds,
    filters,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
