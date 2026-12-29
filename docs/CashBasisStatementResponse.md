# CashBasisStatementResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**cashBasis** | **Array&lt;{ [key: string]: any; }&gt;** | One row per account or top-line metric: account_id, account_name, account_number, account_type, parent and hierarchy, plus numeric \&#39;&lt;period&gt;_&lt;breakdown&gt;\&#39;, \&#39;&lt;period&gt;_Total\&#39; and (multi-period) \&#39;Total\&#39; amounts. | [default to undefined]
**startDate** | **string** | ISO 8601 datetime without offset. | [default to undefined]
**endDate** | **string** | ISO 8601 datetime without offset. | [default to undefined]
**cadence** | **string** |  | [default to undefined]
**headers** | **{ [key: string]: Array&lt;string&gt;; }** | Breakdown column names per period key. | [default to undefined]
**breakdown** | **{ [key: string]: number | null; }** | Breakdown name to the ID of the record it groups by. | [default to undefined]
**referenceDates** | [**{ [key: string]: CashBasisStatementReferenceDate; }**](CashBasisStatementReferenceDate.md) | Fiscal period bounds per period key; empty for calendar cadences. | [default to undefined]
**newEntities** | [**Array&lt;CashBasisStatementNewEntity&gt;**](CashBasisStatementNewEntity.md) |  | [default to undefined]

## Example

```typescript
import { CashBasisStatementResponse } from 'campfire-typescript-sdk';

const instance: CashBasisStatementResponse = {
    cashBasis,
    startDate,
    endDate,
    cadence,
    headers,
    breakdown,
    referenceDates,
    newEntities,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
