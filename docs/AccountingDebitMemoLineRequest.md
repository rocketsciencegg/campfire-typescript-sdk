# AccountingDebitMemoLineRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**debitMemo** | **number** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**tax** | **number** |  | [optional] [default to undefined]
**taxDescription** | **string** |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**account** | **number** |  | [default to undefined]
**taxRate** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingDebitMemoLineRequest } from 'campfire-typescript-sdk';

const instance: AccountingDebitMemoLineRequest = {
    debitMemo,
    description,
    amount,
    tax,
    taxDescription,
    tagIds,
    tagGroupIds,
    account,
    taxRate,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
