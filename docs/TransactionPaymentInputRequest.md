# TransactionPaymentInputRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**transactionId** | **number** |  | [default to undefined]
**amount** | **number** |  | [default to undefined]
**postedAt** | **string** | Payment date for term discount calculation | [default to undefined]
**withholdingAmount** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { TransactionPaymentInputRequest } from 'campfire-typescript-sdk';

const instance: TransactionPaymentInputRequest = {
    transactionId,
    amount,
    postedAt,
    withholdingAmount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
