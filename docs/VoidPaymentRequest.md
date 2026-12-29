# VoidPaymentRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**voidDate** | **string** |  | [optional] [default to undefined]
**reversalAccountId** | **number** | Account to post the reversal to instead of Uncategorized. | [optional] [default to undefined]

## Example

```typescript
import { VoidPaymentRequest } from 'campfire-typescript-sdk';

const instance: VoidPaymentRequest = {
    voidDate,
    reversalAccountId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
