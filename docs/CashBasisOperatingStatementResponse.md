# CashBasisOperatingStatementResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**cashBasis** | **Array&lt;{ [key: string]: any; }&gt;** | One row per account or top-line metric with numeric \&#39;&lt;period&gt;_&lt;breakdown&gt;\&#39;, \&#39;&lt;period&gt;_Total\&#39; and (multi-period) \&#39;Total\&#39; amounts. | [default to undefined]
**headers** | **{ [key: string]: Array&lt;string&gt;; }** | Breakdown column names per period key. | [default to undefined]
**startDate** | **string** |  | [default to undefined]
**endDate** | **string** |  | [default to undefined]
**cadence** | **string** |  | [default to undefined]
**referenceDates** | [**{ [key: string]: CashBasisOperatingStatementReferenceDate; }**](CashBasisOperatingStatementReferenceDate.md) | Fiscal period bounds per period key; empty for calendar cadences. | [default to undefined]
**breakdown** | **{ [key: string]: number | null; }** | Breakdown name to the ID of the record it groups by. | [default to undefined]
**newEntities** | **{ [key: string]: any; }** | Always an empty object. | [default to undefined]
**basis** | [**CashBasisOperatingStatementBasis**](CashBasisOperatingStatementBasis.md) |  | [default to undefined]

## Example

```typescript
import { CashBasisOperatingStatementResponse } from 'campfire-typescript-sdk';

const instance: CashBasisOperatingStatementResponse = {
    cashBasis,
    headers,
    startDate,
    endDate,
    cadence,
    referenceDates,
    breakdown,
    newEntities,
    basis,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
