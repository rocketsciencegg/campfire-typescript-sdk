# AccountingCreditMemoLine


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**accountNumber** | **string** |  | [readonly] [default to undefined]
**accountName** | **string** | Combines account number and name in the format \&quot;number - name\&quot; | [readonly] [default to undefined]
**productName** | **string** |  | [optional] [readonly] [default to undefined]
**anrokItemId** | **string** |  | [optional] [readonly] [default to undefined]
**departmentName** | **string** |  | [optional] [readonly] [default to undefined]
**tags** | **Array&lt;{ [key: string]: any; }&gt;** |  | [readonly] [default to undefined]
**taxRateName** | **string** |  | [optional] [readonly] [default to undefined]
**taxRateValue** | **number** |  | [optional] [readonly] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**tax** | **number** |  | [optional] [default to undefined]
**taxDescription** | **string** |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [readonly] [default to undefined]
**product** | **number** |  | [optional] [default to undefined]
**account** | **number** |  | [default to undefined]
**taxRate** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingCreditMemoLine } from 'campfire-typescript-sdk';

const instance: AccountingCreditMemoLine = {
    id,
    accountNumber,
    accountName,
    productName,
    anrokItemId,
    departmentName,
    tags,
    taxRateName,
    taxRateValue,
    description,
    amount,
    tax,
    taxDescription,
    tagIds,
    tagGroupIds,
    createdAt,
    lastModifiedAt,
    product,
    account,
    taxRate,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
