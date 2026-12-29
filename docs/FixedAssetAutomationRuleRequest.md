# FixedAssetAutomationRuleRequest

Serializer for automation rules

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | Descriptive name for this rule | [default to undefined]
**entity** | **number** | Entity this rule applies to (determines book currency) | [default to undefined]
**account** | **number** | Create assets when transactions are posted to this account | [default to undefined]
**amountThreshold** | **number** | Minimum transaction amount in book currency (materiality threshold) | [default to undefined]
**assetClass** | **number** | Asset class to use for created assets | [default to undefined]
**needsReview** | **boolean** | If true, queue assets for review before creation | [optional] [default to undefined]
**forwardLooking** | **boolean** | Only apply to transactions created after this rule | [optional] [default to undefined]

## Example

```typescript
import { FixedAssetAutomationRuleRequest } from 'campfire-typescript-sdk';

const instance: FixedAssetAutomationRuleRequest = {
    name,
    entity,
    account,
    amountThreshold,
    assetClass,
    needsReview,
    forwardLooking,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
