# MarkPaidTransactionRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**transactionMatchId** | **number** |  | [optional] [default to undefined]
**transactionId** | **number** |  | [optional] [default to undefined]
**transactionIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**accountId** | **number** |  | [optional] [default to undefined]
**amount** | **number** |  | [default to undefined]
**amountPayable** | **number** |  | [optional] [default to undefined]
**creditAccountId** | **number** |  | [optional] [default to undefined]
**writeoffAccountId** | **number** |  | [optional] [default to undefined]
**withholdingAmount** | **number** |  | [optional] [default to undefined]
**withholdingTaxRateId** | **number** |  | [optional] [default to undefined]
**counterpartyEntity** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { MarkPaidTransactionRequest } from 'campfire-typescript-sdk';

const instance: MarkPaidTransactionRequest = {
    transactionMatchId,
    transactionId,
    transactionIds,
    accountId,
    amount,
    amountPayable,
    creditAccountId,
    writeoffAccountId,
    withholdingAmount,
    withholdingTaxRateId,
    counterpartyEntity,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
