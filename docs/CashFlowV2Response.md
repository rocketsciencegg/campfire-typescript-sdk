# CashFlowV2Response

The cash flow statement with its period, the basis applied and any currency translation warnings.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**periods** | **Array&lt;string&gt;** |  | [default to undefined]
**operating** | [**Section**](Section.md) |  | [default to undefined]
**investing** | [**Section**](Section.md) |  | [default to undefined]
**financing** | [**Section**](Section.md) |  | [default to undefined]
**fxEffect** | **{ [key: string]: string; }** |  | [default to undefined]
**netChange** | **{ [key: string]: string; }** |  | [default to undefined]
**beginningCash** | **{ [key: string]: string; }** |  | [default to undefined]
**endingCash** | **{ [key: string]: string; }** |  | [default to undefined]
**plug** | **{ [key: string]: string; }** |  | [default to undefined]
**noncashDisclosures** | [**Array&lt;Disclosure&gt;**](Disclosure.md) |  | [default to undefined]
**cadence** | **string** |  | [default to undefined]
**referenceDates** | **{ [key: string]: any; }** |  | [default to undefined]
**labels** | **{ [key: string]: any; }** |  | [readonly] [default to undefined]
**startDate** | **string** |  | [default to undefined]
**endDate** | **string** |  | [default to undefined]
**basis** | [**CashFlowV2Basis**](CashFlowV2Basis.md) |  | [default to undefined]
**translationWarnings** | **Array&lt;string&gt;** |  | [optional] [default to undefined]
**translationUnresolved** | [**Array&lt;CashFlowV2TranslationUnresolved&gt;**](CashFlowV2TranslationUnresolved.md) |  | [optional] [default to undefined]

## Example

```typescript
import { CashFlowV2Response } from 'campfire-typescript-sdk';

const instance: CashFlowV2Response = {
    periods,
    operating,
    investing,
    financing,
    fxEffect,
    netChange,
    beginningCash,
    endingCash,
    plug,
    noncashDisclosures,
    cadence,
    referenceDates,
    labels,
    startDate,
    endDate,
    basis,
    translationWarnings,
    translationUnresolved,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
