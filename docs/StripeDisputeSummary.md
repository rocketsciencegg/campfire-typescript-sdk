# StripeDisputeSummary

Schema for the ``stripe_dispute`` summary on the detail payload; never parses input.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**StripeDisputeSummaryStatusEnum**](StripeDisputeSummaryStatusEnum.md) |  | [default to undefined]
**journalEntry** | **number** |  | [default to undefined]

## Example

```typescript
import { StripeDisputeSummary } from 'campfire-typescript-sdk';

const instance: StripeDisputeSummary = {
    status,
    journalEntry,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
