# CustomFieldRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** |  | [default to undefined]
**label** | **string** |  | [default to undefined]
**fieldType** | [**FieldTypeEnum**](FieldTypeEnum.md) |  | [default to undefined]
**_options** | **any** |  | [optional] [default to undefined]
**isRequired** | **boolean** |  | [optional] [default to undefined]
**displayOrder** | **number** |  | [optional] [default to undefined]
**isActive** | **boolean** |  | [optional] [default to undefined]
**includeOnInvoice** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { CustomFieldRequest } from 'campfire-typescript-sdk';

const instance: CustomFieldRequest = {
    name,
    label,
    fieldType,
    _options,
    isRequired,
    displayOrder,
    isActive,
    includeOnInvoice,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
