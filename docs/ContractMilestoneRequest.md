# ContractMilestoneRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**contract** | **number** |  | [optional] [default to undefined]
**billingCadence** | [**BillingCadence450Enum**](BillingCadence450Enum.md) |  | [optional] [default to undefined]
**billingTiming** | [**BillingTimingEnum**](BillingTimingEnum.md) |  | [optional] [default to undefined]
**firstInvoiceDate** | **string** |  | [optional] [default to undefined]
**billingPaymentTerm** | **number** |  | [optional] [default to undefined]
**product** | **number** |  | [optional] [default to undefined]
**milestoneName** | **string** |  | [default to undefined]
**milestoneDate** | **string** |  | [default to undefined]
**amount** | **number** |  | [default to undefined]
**quantity** | **number** |  | [optional] [default to undefined]
**rate** | **number** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { ContractMilestoneRequest } from 'campfire-typescript-sdk';

const instance: ContractMilestoneRequest = {
    contract,
    billingCadence,
    billingTiming,
    firstInvoiceDate,
    billingPaymentTerm,
    product,
    milestoneName,
    milestoneDate,
    amount,
    quantity,
    rate,
    description,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
