# MarkPaidEmptyTransactionRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**accountId** | **number** |  | [default to undefined]
**accountName** | **string** |  | [default to undefined]
**amount** | **number** |  | [default to undefined]
**paymentDate** | **string** |  | [default to undefined]
**departmentId** | **number** |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**memo** | **string** |  | [optional] [default to undefined]
**externalId** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**amountInInvoiceCurrency** | **number** |  | [optional] [default to undefined]
**amountInBillCurrency** | **number** |  | [optional] [default to undefined]
**withholdingAmount** | **number** |  | [optional] [default to undefined]
**withholdingTaxRateId** | **number** |  | [optional] [default to undefined]
**counterpartyEntity** | **number** |  | [optional] [default to undefined]
**paymentMethod** | [**MarkPaidEmptyTransactionPaymentMethodEnum**](MarkPaidEmptyTransactionPaymentMethodEnum.md) |  | [optional] [default to undefined]

## Example

```typescript
import { MarkPaidEmptyTransactionRequest } from 'campfire-typescript-sdk';

const instance: MarkPaidEmptyTransactionRequest = {
    accountId,
    accountName,
    amount,
    paymentDate,
    departmentId,
    tagIds,
    memo,
    externalId,
    currency,
    amountInInvoiceCurrency,
    amountInBillCurrency,
    withholdingAmount,
    withholdingTaxRateId,
    counterpartyEntity,
    paymentMethod,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
