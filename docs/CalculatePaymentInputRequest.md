# CalculatePaymentInputRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**transactions** | [**Array&lt;TransactionPaymentInputRequest&gt;**](TransactionPaymentInputRequest.md) |  | [optional] [default to undefined]
**creditMemos** | [**Array&lt;CreditMemoPaymentInputRequest&gt;**](CreditMemoPaymentInputRequest.md) |  | [optional] [default to undefined]
**emptyTransactions** | [**Array&lt;EmptyTransactionInputRequest&gt;**](EmptyTransactionInputRequest.md) |  | [optional] [default to undefined]

## Example

```typescript
import { CalculatePaymentInputRequest } from 'campfire-typescript-sdk';

const instance: CalculatePaymentInputRequest = {
    transactions,
    creditMemos,
    emptyTransactions,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
