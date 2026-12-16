import{r as l,b as p,a as s}from"./iframe-Ch_gnsCG.js";import{f as H}from"./figmaDesign-CKKXRVNK.js";import{g as i}from"./UserProfileContent-CCL7T-vx.js";import"./preload-helper-Dp1pzeXC.js";import"./Button--KO5nwFl.js";import"./clsx-B-dksMZM.js";import"./styled-DamM2wC_.js";import"./extendSxProp-D72rGJmQ.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DG1UtbpT.js";import"./TransitionGroupContext-B_dEIMXH.js";import"./MapToggleButtonPresentational-D5Wt9lv0.js";import"./Remove-BJ_FpR7s.js";import"./createSvgIcon-jQvEev_2.js";import"./SvgIcon-VfCCzYtR.js";import"./IconButton-BiKOvug0.js";import"./Paper-BDHHT3n0.js";import"./Box-cOpbQ4P4.js";import"./XIcon-DhQrK9eW.js";import"./Stack-71L-peQZ.js";import"./styled-CFwM-wG-.js";import"./createStyled-B0mwuD-T.js";import"./useThemeProps-Bui2rnJM.js";import"./Typography-B6iNTG6L.js";import"./Box-MDZH71HR.js";import"./Container-Do872y0W.js";import"./FlexBox-BJDutSMa.js";import"./Brand-B7tZtkV8.js";import"./IconButton-COk3M0Pu.js";import"./LinkButton-psj_iLM7.js";import"./AppInfoRow-EoG_77M6.js";import"./_IconPopover-DGA9b9mP.js";import"./Popover-ULjQN5iI.js";import"./utils-DR4nIW9K.js";import"./index-Cq49srXN.js";import"./index-CWKYMXH0.js";import"./Modal-DtWgnX9z.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./resolveComponentProps-CKbV9eso.js";import"./useSlotProps-smiAlMSi.js";import"./InfoIcon-DKOGMoWZ.js";import"./Text-B8jHrgzm.js";import"./AppSettings-DqpRHjDI.js";import"./CogIcon-DdQAaDVx.js";import"./Badge-DELPLfcY.js";import"./Badge-DkqP1H0D.js";import"./Chip-C-2QKzH6.js";import"./Chip-w0-KGUJl.js";import"./Divider-DeOQ5QvR.js";import"./Divider-BPuGRIyZ.js";import"./dividerClasses-BDquPJIw.js";import"./ThemeSwitchRow-DdKw4XcK.js";import"./Skeleton-PGsgXd1O.js";import"./Skeleton-BkHcwPsY.js";import"./TextField-BJChpKjX.js";import"./useFormControl-D5hR3kNv.js";import"./FormControl-CxpSqRfu.js";import"./ListContext-lnYSCF8I.js";import"./useControlled-D60KaDGX.js";import"./FormHelperText-BpNVRTA7.js";import"./MenuItem-VROyTogz.js";import"./ExpandMoreIcon-ftmMy21R.js";import"./ListItem-Cpc_SCYr.js";import"./Toolbar-mmthiQcC.js";import"./Close-CBkRZfLQ.js";import"./Popper-D7ksOIQX.js";import"./FormControlLabel-D6vXz3Zk.js";import"./Edit-CfVljZTc.js";import"./SvgIcon-BLVHZGVi.js";import"./TableRow-BnPKkqwZ.js";import"./TableCell-3jyjmtIT.js";import"./TreeView-CvlAB7Pz.js";import"./useThemeProps-DiQvUMHn.js";import"./index-hst-ETRQ.js";import"./Collapse-DXoE_CLx.js";import"./Dialog-BHAESnbD.js";import"./DialogContent-D0hfn_i1.js";import"./Alert-DwjOo8wR.js";import"./useSlot-BbfbYDy6.js";import"./LinearProgress-DPo1-d9y.js";import"./LinearProgress-DDgZIZ7S.js";import"./Spinner-Buuthkr2.js";import"./CircularProgress-CDafZxyk.js";import"./TextField-CmqsBwuu.js";import"./FormControl-CWi-LfCg.js";import"./FormHelperText-CMPPi3hr.js";import"./LabeledSwitch-CcK6RRga.js";import"./Switch-CSPa8AC7.js";import"./Switch-DA6ryEJl.js";import"./RadioGroup-D8N2fHl9.js";import"./ToggleButton-BfmCJdOz.js";import"./ToggleButton-uNT1rFCZ.js";import"./ToggleButtonGroup-BTDrr7iH.js";import"./MenuItem-Drdx2hMs.js";import"./Tabs-CpSmj_Fm.js";import"./AccordionSummary-BNEJSoTk.js";import"./Paper-C7jrL2uH.js";import"./ErrorFallback-CGFAz3p0.js";import"./ErrorFallbackText-Cu0Dfy32.js";import"./ErrorFallbackWrapper-KEWYcyfS.js";import"./loaderMarkup-CyHZiiTj.js";const Pt={title:"Inputs/Autocomplete",component:i,tags:["autodocs"],parameters:{...H("https://www.figma.com/design/DTHPiGn1VDLvUpiuxSqC0h/MUI-for-Figma-Material-UI-v5.16.0?node-id=6046-4249&t=jap5NMqoYYKJjVJz-4"),docs:{description:{component:`
A Design System wrapper around MUI **Autocomplete** that follows **MUI’s expected value model**.

---

## How MUI expects Autocomplete to work

MUI Autocomplete is designed to be controlled using the **actual option object(s)**, not just an id.

- **Single select**: \`value\` should be \`Option | null\`
- **Multi select**: \`value\` should be \`Option[]\` and you set \`multiple\`

This is important because MUI needs the full option object to:
- Render the selected label(s) correctly
- Match options to selected values (using \`isOptionEqualToValue\`)
- Render tags (chips) in \`multiple\` mode
- Handle keyboard interactions and deletion (tag props)

This wrapper keeps that model so you don’t have to do id-to-option mapping inside the component.

---

## Controlled usage in apps

### Single select
Store the selected **Option** (or \`null\`) in state:

\`\`\`tsx
const [country, setCountry] = useState<Option | null>(null);

<Autocomplete
  label="Country"
  options={options}
  value={country}
  onChange={setCountry}
/>
\`\`\`

### Multi select (chips)
Store an array of **Option**:

\`\`\`tsx
const [countries, setCountries] = useState<Option[]>([]);

<Autocomplete
  multiple
  label="Countries"
  options={options}
  value={countries}
  onChange={setCountries}
/>
\`\`\`

### If your app stores ids (e.g. in a form)
Keep this component MUI-native, and map at the app layer:

\`\`\`tsx
// app stores countryCode: string | null
const selected = options.find(o => o.value === countryCode) ?? null;

<Autocomplete
  label="Country"
  options={options}
  value={selected}
  onChange={(opt) => setCountryCode(opt?.value ?? null)}
/>
\`\`\`

This keeps the DS component simple while still supporting id-based form state.

---

## Props
- \`label: string\` — Input label.
- \`options: Option[]\` — Array of \`{ label; value; icon? }\`.
- **Single mode**
  - \`value: Option | null\`
  - \`onChange: (value: Option | null) => void\`
- **Multiple mode**
  - \`multiple: true\`
  - \`value: Option[]\`
  - \`onChange: (value: Option[]) => void\`
- \`placeholder?: string\`
- \`disabled?: boolean\`
- \`error?: boolean\`
- \`helperText?: string\`
- \`fullWidth?: boolean\` (default \`true\`)
- \`size?: "small" | "medium"\` (default \`"small"\`)
        `}}}},q=e=>new Promise(t=>setTimeout(t,e)),r=[{label:"Afghanistan",value:"AF"},{label:"Albania",value:"AL"},{label:"Algeria",value:"DZ"},{label:"Andorra",value:"AD"},{label:"Angola",value:"AO"},{label:"Argentina",value:"AR"},{label:"Armenia",value:"AM"},{label:"Australia",value:"AU"},{label:"Austria",value:"AT"},{label:"Azerbaijan",value:"AZ"}],u={render:()=>{const[e,t]=l.useState(null);return s(i,{label:"Select country",value:e,onChange:t,options:r,placeholder:"Start typing…"})}},c={render:()=>{const[e,t]=l.useState(r.find(o=>o.value==="AT")??null);return s(i,{label:"Select country",value:e,onChange:t,options:r})}},m={render:()=>{const[e,t]=l.useState(null);return s(i,{label:"Country",value:e,onChange:t,options:r,helperText:"Pick your country of residence",placeholder:"Search countries"})}},d={render:()=>{const[e]=l.useState(r.find(t=>t.value==="AU")??null);return s(i,{label:"Country",value:e,onChange:()=>{},options:r,disabled:!0})}},v={render:()=>{const[e,t]=l.useState([]),[o,n]=l.useState(null),[a,y]=l.useState(!1),$=async()=>{y(!0),await q(900),t(r),y(!1)};return p("div",{style:{display:"grid",gap:12,maxWidth:420},children:[s(i,{label:"Country (async)",options:e,value:o,onChange:n,placeholder:a?"Loading…":"Start typing…",disabled:a,loading:a,onOpen:()=>{e.length===0&&!a&&$()},noOptionsText:a?"Fetching countries…":"No matches"}),p("div",{style:{fontSize:12,opacity:.8},children:["Selected: ",o?`${o.label} (${o.value})`:"—"]})]})}},g={render:()=>{const[e,t]=l.useState("AT"),o=r.find(n=>n.value===e)??null;return p("div",{style:{display:"grid",gap:12,maxWidth:420},children:[s(i,{label:"Country (form stores id)",options:r,value:o,onChange:n=>t((n==null?void 0:n.value)??null),placeholder:"Start typing…"}),p("div",{style:{fontSize:12,opacity:.8},children:["Form value (id): ",e??"—"]})]})}},h={render:()=>{const[e,t]=l.useState([]),o=3;return p("div",{style:{display:"grid",gap:12,maxWidth:520},children:[s(i,{multiple:!0,label:`Pick up to ${o} countries`,options:r,value:e,onChange:t,placeholder:"Choose…",getOptionDisabled:n=>e.length>=o&&!e.some(a=>a.value===n.value)}),p("div",{style:{fontSize:12,opacity:.8},children:["Selected (",e.length,"/",o,"): ",e.length?e.map(n=>n.label).join(", "):"—"]})]})}},kt=["Basic","Preselected","WithHelperText","Disabled","AsyncLoading","StoresIdInFormState","MultiSelectWithLimit"];var S,b,C;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<Option | null>(null);
    return <Autocomplete label="Select country" value={value} onChange={setValue} options={countryOptions} placeholder="Start typing…" />;
  }
}`,...(C=(b=u.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var f,A,O;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<Option | null>(countryOptions.find(o => o.value === "AT") ?? null);
    return <Autocomplete label="Select country" value={value} onChange={setValue} options={countryOptions} />;
  }
}`,...(O=(A=c.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var x,T,V;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<Option | null>(null);
    return <Autocomplete label="Country" value={value} onChange={setValue} options={countryOptions} helperText="Pick your country of residence" placeholder="Search countries" />;
  }
}`,...(V=(T=m.parameters)==null?void 0:T.docs)==null?void 0:V.source}}};var M,w,I;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => {
    const [value] = useState<Option | null>(countryOptions.find(o => o.value === "AU") ?? null);
    return <Autocomplete label="Country" value={value} onChange={() => {}} options={countryOptions} disabled />;
  }
}`,...(I=(w=d.parameters)==null?void 0:w.docs)==null?void 0:I.source}}};var L,U,D;v.parameters={...v.parameters,docs:{...(L=v.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => {
    const [options, setOptions] = useState<Option[]>([]);
    const [value, setValue] = useState<Option | null>(null);
    const [loading, setLoading] = useState(false);
    const load = async () => {
      setLoading(true);
      await wait(900);
      setOptions(countryOptions);
      setLoading(false);
    };
    return <div style={{
      display: "grid",
      gap: 12,
      maxWidth: 420
    }}>
        <Autocomplete label="Country (async)" options={options} value={value} onChange={setValue} placeholder={loading ? "Loading…" : "Start typing…"} disabled={loading} loading={loading} onOpen={() => {
        if (options.length === 0 && !loading) void load();
      }} noOptionsText={loading ? "Fetching countries…" : "No matches"} />

        <div style={{
        fontSize: 12,
        opacity: 0.8
      }}>Selected: {value ? \`\${value.label} (\${value.value})\` : "—"}</div>
      </div>;
  }
}`,...(D=(U=v.parameters)==null?void 0:U.docs)==null?void 0:D.source}}};var W,j,z;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => {
    // what a form library often stores
    const [countryCode, setCountryCode] = useState<string | null>("AT");
    const selected = countryOptions.find(o => o.value === countryCode) ?? null;
    return <div style={{
      display: "grid",
      gap: 12,
      maxWidth: 420
    }}>
        <Autocomplete label="Country (form stores id)" options={countryOptions} value={selected} onChange={opt => setCountryCode(opt?.value ?? null)} placeholder="Start typing…" />

        <div style={{
        fontSize: 12,
        opacity: 0.8
      }}>Form value (id): {countryCode ?? "—"}</div>
      </div>;
  }
}`,...(z=(j=g.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var P,k,F;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => {
    const [values, setValues] = useState<Option[]>([]);
    const limit = 3;
    return <div style={{
      display: "grid",
      gap: 12,
      maxWidth: 520
    }}>
        <Autocomplete multiple label={\`Pick up to \${limit} countries\`} options={countryOptions} value={values} onChange={setValues} placeholder="Choose…" getOptionDisabled={opt => values.length >= limit && !values.some(v => v.value === opt.value)} />

        <div style={{
        fontSize: 12,
        opacity: 0.8
      }}>
          Selected ({values.length}/{limit}): {values.length ? values.map(v => v.label).join(", ") : "—"}
        </div>
      </div>;
  }
}`,...(F=(k=h.parameters)==null?void 0:k.docs)==null?void 0:F.source}}};export{v as AsyncLoading,u as Basic,d as Disabled,h as MultiSelectWithLimit,c as Preselected,g as StoresIdInFormState,m as WithHelperText,kt as __namedExportsOrder,Pt as default};
