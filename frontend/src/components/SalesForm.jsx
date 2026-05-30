import { useState } from "react";
import API from "../services/api";

function SalesForm({ refresh }) {
const [company, setCompany] = useState("");
const [revenue, setRevenue] = useState("");
const [region, setRegion] = useState("");

const handleSubmit = async (e) => {
e.preventDefault();

```
await API.post("/sales", {
  company,
  revenue: Number(revenue),
  region,
});

setCompany("");
setRevenue("");
setRegion("");

refresh();
```

};

return ( <form onSubmit={handleSubmit}>
<input
type="text"
placeholder="Company"
value={company}
onChange={(e) => setCompany(e.target.value)}
/>

```
  <input
    type="number"
    placeholder="Revenue"
    value={revenue}
    onChange={(e) => setRevenue(e.target.value)}
  />

  <input
    type="text"
    placeholder="Region"
    value={region}
    onChange={(e) => setRegion(e.target.value)}
  />

  <button type="submit">
    Add Company
  </button>
</form>
```

);
}

export default SalesForm;
