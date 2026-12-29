# PatchedCostAllocationRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**lines** | [**Array&lt;CostAllocationLineRequest&gt;**](CostAllocationLineRequest.md) |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**number** | **string** |  | [optional] [default to undefined]
**isDynamic** | **boolean** |  | [optional] [default to undefined]
**membershipMode** | [**MembershipModeEnum**](MembershipModeEnum.md) |  | [optional] [default to undefined]
**account** | **number** |  | [optional] [default to undefined]
**basis** | **number** |  | [optional] [default to undefined]
**destinationAccount** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedCostAllocationRequest } from 'campfire-typescript-sdk';

const instance: PatchedCostAllocationRequest = {
    lines,
    name,
    number,
    isDynamic,
    membershipMode,
    account,
    basis,
    destinationAccount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
