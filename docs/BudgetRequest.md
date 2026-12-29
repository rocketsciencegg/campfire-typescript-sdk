# BudgetRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** |  | [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**cadence** | **string** |  | [optional] [default to undefined]
**startDate** | **string** |  | [default to undefined]
**endDate** | **string** |  | [optional] [default to undefined]
**periods** | **number** |  | [optional] [default to undefined]
**breakdownType** | [**BreakdownTypeEnum**](BreakdownTypeEnum.md) |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { BudgetRequest } from 'campfire-typescript-sdk';

const instance: BudgetRequest = {
    name,
    description,
    cadence,
    startDate,
    endDate,
    periods,
    breakdownType,
    tagIds,
    tagGroupIds,
    currency,
    entity,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
