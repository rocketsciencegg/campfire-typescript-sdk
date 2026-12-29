# AccountingBillLine


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [optional] [default to undefined]
**accountNumber** | **string** |  | [readonly] [default to undefined]
**accountName** | **string** | Combines account number and name in the format \&quot;number - name\&quot; | [readonly] [default to undefined]
**departmentName** | **string** |  | [optional] [readonly] [default to undefined]
**departmentCode** | **string** |  | [optional] [readonly] [default to undefined]
**billCustomerName** | **string** |  | [optional] [readonly] [default to undefined]
**tags** | **Array&lt;{ [key: string]: any; }&gt;** |  | [readonly] [default to undefined]
**amortizationSchedule** | [**Array&lt;AmortizationSchedule&gt;**](AmortizationSchedule.md) |  | [readonly] [default to undefined]
**taxRateName** | **string** |  | [optional] [readonly] [default to undefined]
**taxRateValue** | **number** |  | [optional] [readonly] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**tax** | **number** |  | [optional] [default to undefined]
**taxDescription** | **string** |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [readonly] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**sourceId** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [readonly] [default to undefined]
**account** | **number** |  | [default to undefined]
**taxRate** | **number** |  | [optional] [default to undefined]
**billCustomer** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingBillLine } from 'campfire-typescript-sdk';

const instance: AccountingBillLine = {
    id,
    accountNumber,
    accountName,
    departmentName,
    departmentCode,
    billCustomerName,
    tags,
    amortizationSchedule,
    taxRateName,
    taxRateValue,
    description,
    amount,
    tax,
    taxDescription,
    tagIds,
    tagGroupIds,
    source,
    sourceId,
    currency,
    createdAt,
    lastModifiedAt,
    account,
    taxRate,
    billCustomer,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
