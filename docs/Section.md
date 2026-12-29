# Section


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**key** | **string** |  | [default to undefined]
**label** | **string** |  | [default to undefined]
**displayLabel** | **string** |  | [readonly] [default to undefined]
**subtotalLabel** | **string** |  | [readonly] [default to undefined]
**lines** | [**Array&lt;Line&gt;**](Line.md) |  | [default to undefined]
**subtotal** | **{ [key: string]: string; }** |  | [default to undefined]

## Example

```typescript
import { Section } from 'campfire-typescript-sdk';

const instance: Section = {
    key,
    label,
    displayLabel,
    subtotalLabel,
    lines,
    subtotal,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
