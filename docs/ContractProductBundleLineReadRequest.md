# ContractProductBundleLineReadRequest

Read-only serializer for ContractProductBundleLine.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**product** | **number** |  | [default to undefined]
**amount** | **number** | Dollar amount allocated to this product | [default to undefined]
**originalPercentage** | **number** | Original percentage from source ProductBundle for auditing | [optional] [default to undefined]
**componentType** | [**ComponentTypeEnum**](ComponentTypeEnum.md) | Snapshotted from ProductBundleLine.component_type at snapshot time. NULL &#x3D; legacy single-type bundle.  * &#x60;SUBSCRIPTION&#x60; - Subscription * &#x60;MILESTONE&#x60; - Milestone * &#x60;USAGE&#x60; - Usage | [optional] [default to undefined]
**milestoneFrequency** | [**MilestoneFrequencyEnum**](MilestoneFrequencyEnum.md) |  | [optional] [default to undefined]

## Example

```typescript
import { ContractProductBundleLineReadRequest } from 'campfire-typescript-sdk';

const instance: ContractProductBundleLineReadRequest = {
    product,
    amount,
    originalPercentage,
    componentType,
    milestoneFrequency,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
