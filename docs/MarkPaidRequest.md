# MarkPaidRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**transactionMatchId** | **number** |  | [optional] [default to undefined]
**transactions** | [**Array&lt;MarkPaidTransactionRequest&gt;**](MarkPaidTransactionRequest.md) |  | [optional] [default to undefined]
**creditMemos** | [**Array&lt;MarkPaidCreditMemoRequest&gt;**](MarkPaidCreditMemoRequest.md) |  | [optional] [default to undefined]
**debitMemos** | [**Array&lt;MarkPaidDebitMemoRequest&gt;**](MarkPaidDebitMemoRequest.md) |  | [optional] [default to undefined]
**emptyTransactions** | [**Array&lt;MarkPaidEmptyTransactionRequest&gt;**](MarkPaidEmptyTransactionRequest.md) |  | [optional] [default to undefined]

## Example

```typescript
import { MarkPaidRequest } from 'campfire-typescript-sdk';

const instance: MarkPaidRequest = {
    transactionMatchId,
    transactions,
    creditMemos,
    debitMemos,
    emptyTransactions,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
