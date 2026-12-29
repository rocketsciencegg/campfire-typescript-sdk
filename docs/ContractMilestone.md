# ContractMilestone


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]
**billingCadence** | [**BillingCadence450Enum**](BillingCadence450Enum.md) |  | [optional] [default to undefined]
**billingTiming** | [**BillingTimingEnum**](BillingTimingEnum.md) |  | [optional] [default to undefined]
**firstInvoiceDate** | **string** |  | [optional] [default to undefined]
**billingPaymentTerm** | **number** |  | [optional] [default to undefined]
**product** | **number** |  | [optional] [default to undefined]
**productBundle** | **number** | Get bundle ID from contract_product_bundle.source_bundle or legacy product_bundle. | [readonly] [default to undefined]
**contractProductBundle** | [**ContractProductBundleRead**](ContractProductBundleRead.md) |  | [readonly] [default to undefined]
**productName** | **string** |  | [optional] [readonly] [default to undefined]
**productBundleName** | **string** | Get bundle name from contract_product_bundle or legacy product_bundle. | [readonly] [default to undefined]
**milestoneName** | **string** |  | [default to undefined]
**milestoneDate** | **string** |  | [default to undefined]
**amount** | **number** |  | [default to undefined]
**quantity** | **number** |  | [optional] [default to undefined]
**rate** | **number** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]
**departmentName** | **string** |  | [optional] [readonly] [default to undefined]
**tags** | **Array&lt;{ [key: string]: any; }&gt;** |  | [readonly] [default to undefined]
**revenueTransactionId** | **number** |  | [optional] [readonly] [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** | Get last_modified_at with fallback for when computed_last_modified_at is not present | [readonly] [default to undefined]
**isDeleted** | **boolean** |  | [optional] [readonly] [default to false]
**deletedAt** | **string** |  | [readonly] [default to undefined]

## Example

```typescript
import { ContractMilestone } from 'campfire-typescript-sdk';

const instance: ContractMilestone = {
    id,
    contract,
    billingCadence,
    billingTiming,
    firstInvoiceDate,
    billingPaymentTerm,
    product,
    productBundle,
    contractProductBundle,
    productName,
    productBundleName,
    milestoneName,
    milestoneDate,
    amount,
    quantity,
    rate,
    description,
    department,
    departmentName,
    tags,
    revenueTransactionId,
    createdAt,
    lastModifiedAt,
    isDeleted,
    deletedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
