# ProductBundleLineRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**product** | **number** |  | [default to undefined]
**percentageAllocation** | **number** |  | [default to undefined]
**componentType** | [**ComponentTypeEnum**](ComponentTypeEnum.md) | Component type for this line in a mixed-type bundle. NULL &#x3D; legacy single-type bundle (type inherited from the referencing ContractSubscription/Milestone/Usage).  * &#x60;SUBSCRIPTION&#x60; - Subscription * &#x60;MILESTONE&#x60; - Milestone * &#x60;USAGE&#x60; - Usage | [optional] [default to undefined]
**milestoneFrequency** | [**MilestoneFrequencyEnum**](MilestoneFrequencyEnum.md) |  | [optional] [default to undefined]

## Example

```typescript
import { ProductBundleLineRequest } from 'campfire-typescript-sdk';

const instance: ProductBundleLineRequest = {
    product,
    percentageAllocation,
    componentType,
    milestoneFrequency,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
