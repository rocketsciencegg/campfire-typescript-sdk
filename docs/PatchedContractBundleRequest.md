# PatchedContractBundleRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rebalance** | **boolean** |  | [optional] [default to undefined]
**endDate** | **string** | Bundle end date. Required for standard contracts. For evergreen contracts this may be null to follow the contract timeline, or set to a billing-period end date. | [optional] [default to undefined]
**rebalanceJournalEntriesIndefinitely** | **boolean** | Should only be used for Evergreen contracts. When true, linked invoice journal entries are rebalanced on each evergreen contract extension. | [optional] [default to false]
**lines** | [**Array&lt;ContractBundleLineRequest&gt;**](ContractBundleLineRequest.md) |  | [optional] [default to undefined]
**bundleName** | **string** |  | [optional] [default to undefined]
**bundleDescription** | **string** |  | [optional] [default to undefined]
**startDate** | **string** |  | [optional] [default to undefined]
**useDailyAccounting** | **boolean** |  | [optional] [default to undefined]
**prorationMethod** | [**ProrationMethodEnum**](ProrationMethodEnum.md) |  | [optional] [default to undefined]
**useCatchup** | **boolean** |  | [optional] [default to undefined]
**catchupDate** | **string** |  | [optional] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedContractBundleRequest } from 'campfire-typescript-sdk';

const instance: PatchedContractBundleRequest = {
    rebalance,
    endDate,
    rebalanceJournalEntriesIndefinitely,
    lines,
    bundleName,
    bundleDescription,
    startDate,
    useDailyAccounting,
    prorationMethod,
    useCatchup,
    catchupDate,
    contract,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
