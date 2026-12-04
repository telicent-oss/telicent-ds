import{a as e,b as a,r as D,F as S}from"./iframe-03VLG_Rg.js";import{r as A,B as l}from"./UserProfileContent-DwkPbgsA.js";import{X as O}from"./XIcon-BS1SgDFS.js";import{c as E,T as F}from"./Text-DNhFq1X9.js";import{F as p}from"./FlexBox-CmkMneTT.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-DltQhtfN.js";import"./clsx-B-dksMZM.js";import"./styled-ri-HvmIu.js";import"./extendSxProp-B5ASPSgK.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DOnODDda.js";import"./TransitionGroupContext-BTISXi-7.js";import"./MapToggleButtonPresentational-BcosjKZq.js";import"./Remove-DP9oXhxC.js";import"./createSvgIcon-BVQvZ-ug.js";import"./SvgIcon-DtCzZ72L.js";import"./IconButton-DMWTM9Au.js";import"./Paper-HcWyL9xb.js";import"./Box-CtVdMl0o.js";import"./Brand-DZIbDsne.js";import"./Typography-mr3VnuX0.js";import"./IconButton-DXWcReoP.js";import"./LinkButton-BXmcA1FH.js";import"./AppInfoRow-D7tG9nWG.js";import"./_IconPopover-CNwAMa2l.js";import"./Box-Dw5K-ouC.js";import"./Popover-DKsgLPTL.js";import"./utils-D0JlyUUA.js";import"./index-9gEDTA0K.js";import"./index-BvjDeEcP.js";import"./Modal-CMx5ox7b.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./resolveComponentProps-C5R7PzBs.js";import"./useSlotProps-Bv6v-i_Y.js";import"./InfoIcon-LnJs48H6.js";import"./AppSettings-CYhQrSkJ.js";import"./CogIcon-ccKH5cZ3.js";import"./Badge-DkSCErJx.js";import"./Badge-BoLuTwlT.js";import"./Chip-GqJKLtSn.js";import"./Chip-DAmuoYI3.js";import"./Divider-5-nyqJAF.js";import"./Divider-DaJNk7jK.js";import"./dividerClasses-B8n7Wk5u.js";import"./ThemeSwitchRow-CoORBD42.js";import"./Skeleton-rvKt_fj2.js";import"./Skeleton-ZMNyS4Wt.js";import"./TextField-DU0o-6Yl.js";import"./useFormControl-DFMV26_0.js";import"./FormControl-BXxjuKxf.js";import"./ListContext-DSTfMLfC.js";import"./useControlled-DxODkcdE.js";import"./FormHelperText-DMb__S4R.js";import"./MenuItem-DFlc4zzg.js";import"./ExpandMoreIcon-DbLUmMPV.js";import"./ListItem-BrVUfxI4.js";import"./Toolbar-BgWZWpdT.js";import"./Close-DiFcxPt5.js";import"./Popper-C1HKLk2L.js";import"./FormControlLabel-CnrBwSjJ.js";import"./Stack-CuLklK39.js";import"./styled-Dz1RwuTs.js";import"./createStyled-C44oruMS.js";import"./useThemeProps-CZSzWHDW.js";import"./Edit-B36anx_8.js";import"./SvgIcon-NMXUfgSS.js";import"./TableRow-CapUuiXo.js";import"./TableCell-Dkm_dz70.js";import"./TreeView-BSTUHLOo.js";import"./useThemeProps-BPPSY1SD.js";import"./index-DXho7q2L.js";import"./Collapse-vPAuuoOL.js";import"./Dialog-BPRMNO_0.js";import"./DialogContent-Co66wqtR.js";import"./Alert-DKwKn9hQ.js";import"./useSlot-Dmt-acI2.js";import"./LinearProgress-D7_U6Egc.js";import"./LinearProgress-Dt0whObK.js";import"./Spinner-1pVu83lm.js";import"./CircularProgress-ByRUgN6K.js";import"./TextField-BPc5_Xa8.js";import"./FormControl-BB33NwLP.js";import"./FormHelperText-DG5d0Xwq.js";import"./LabeledSwitch-CEnZ7_jz.js";import"./Switch-BELrmvZO.js";import"./Switch-Ck-ZUe3l.js";import"./RadioGroup-gXEFJjDf.js";import"./Container-BYu4xJ_v.js";import"./ToggleButton-DRgLmiXS.js";import"./ToggleButton-BFaxPpbC.js";import"./ToggleButtonGroup-CbFxadEO.js";import"./MenuItem-y7M3l5c4.js";import"./Tabs-D7b7hM8G.js";import"./AccordionSummary-C7ll5TCJ.js";import"./Paper-BKRP_d9_.js";import"./ErrorFallback-CS41tSt5.js";import"./ErrorFallbackText-Bv4Sq3SP.js";import"./ErrorFallbackWrapper-4KJJkmnx.js";const{fn:I}=__STORYBOOK_MODULE_TEST__,kr={title:"Surfaces/Drawer",component:A,tags:["autodocs"],parameters:{docs:{description:{component:`
A controlled side sheet for a task done beside the page: filters, details, settings. MUI's \`Drawer\` under the DS theme.

---

### The opinion

- **Controlled.** The caller owns \`open\` and \`onClose\`. Escape, a backdrop click and your close button all go through \`onClose\`, so dismissal has one path. A form inside can discard its draft there and know it ran on every dismissal.
- **\`width\`.** A width for a left or right panel, in px when a number. No more \`PaperProps={{ sx: { width } }}\`.
- **Capped at the viewport.** A temporary (modal) drawer's paper has \`maxWidth: 100vw\`, so a fixed width never runs off a narrow screen.

---

### Accessibility

- It's modal: focus moves inside when it opens, is trapped while it's open, and returns to the trigger when it closes (WCAG 2.4.3).
- Give the trigger \`aria-expanded\`, and the panel a heading and a labelled close button (WCAG 4.1.2).

---

### Defaults

- \`width\`: unset. Pass one; MUI otherwise sizes the paper to its content.
- \`maxWidth\`: \`100vw\`, on temporary drawers only. The deprecated, persistent \`InsetDrawer\` keeps its own layout.

---

### Other supported features

- Every MUI \`Drawer\` prop passes through: \`anchor\`, \`variant\`, \`PaperProps\` (your \`sx\` merges after \`width\`), \`ModalProps\`.
- The paper is a flex column, so a header and footer stay put while a \`flex: 1\` body scrolls.

---

### When & how to use it

- **Use it** for a side task with its own controls, such as a filter panel with Apply.
- **Don't use it** for a small contextual overlay; reach for \`PopOver\`.
- **Not for the map inset.** The deprecated \`InsetDrawer\` is the map's ref-driven panel, kept for existing consumers.

---

### Example

\`\`\`tsx
import { Button, Drawer, FlexBox, Text, XIcon } from "@telicent-oss/ds";

<Drawer anchor="right" width={420} open={isOpen} onClose={onClose}>
  <FlexBox direction="row" justifyContent="space-between" sx={{ px: 3, py: 2 }}>
    <Text component="h2">Refine</Text>
    <Button variant="text" aria-label="Close refine" onClick={onClose}>
      <XIcon />
    </Button>
  </FlexBox>
  <FlexBox sx={{ flex: 1, overflowY: "auto", px: 3 }}>{filters}</FlexBox>
  <FlexBox direction="row" justifyContent="flex-end" sx={{ px: 3, py: 2 }}>
    <Button variant="primary" onClick={onApply}>Apply</Button>
  </FlexBox>
</Drawer>
\`\`\`
        `}}},argTypes:{width:{control:{type:"number"},description:"Width of a left or right panel, in px when a number. Capped at the viewport.",table:{type:{summary:"number | string"}}},anchor:{control:{type:"select"},options:["left","right","top","bottom"],description:"The edge the drawer opens from."},open:{control:{type:"boolean"},description:"Controlled. The caller owns it."},onClose:{action:"closed",description:"Escape, a backdrop click, or your close button."},children:{control:!1}},args:{onClose:I()}},d=({body:r,...c})=>{const[o,h]=D.useState(!1),m=()=>h(!1);return a(S,{children:[e(l,{variant:"primary","aria-expanded":o,onClick:()=>h(!0),children:"Open drawer"}),a(A,{anchor:"right",...c,open:o,onClose:m,children:[a(p,{direction:"row",alignItems:"center",justifyContent:"space-between",sx:{px:3,py:2,borderBottom:1,borderColor:"divider"},children:[e(E,{sx:{fontSize:20},children:"Refine"}),e(l,{variant:"text","aria-label":"Close refine",onClick:m,sx:{minWidth:0},children:e(O,{})})]}),e(p,{sx:{flex:1,overflowY:"auto",px:3,py:2},children:r??e(F,{children:"Panel content"})}),e(p,{direction:"row",justifyContent:"flex-end",sx:{px:3,py:2,borderTop:1,borderColor:"divider"},children:e(l,{variant:"primary",onClick:m,children:"Apply"})})]})]})},t={args:{open:!1},parameters:{docs:{description:{story:"Opened from a button. The close button, Escape and a backdrop click all close it through `onClose`."}}},render:()=>e(d,{})},i={args:{open:!1,width:420},parameters:{docs:{description:{story:"`width={420}` from the right: the filter panel's shape."}}},render:r=>e(d,{width:r.width})},n={args:{open:!1,width:1600},parameters:{docs:{description:{story:"A width wider than the screen stops at the viewport, so the sheet never runs off a narrow window."}}},render:r=>e(d,{width:r.width})},s={args:{open:!1,width:420},parameters:{docs:{description:{story:"Long content scrolls in a `flex: 1` body between a fixed header and footer, because the paper is a flex column."}}},render:r=>e(d,{width:r.width,body:e(p,{direction:"column",gap:1,children:Array.from({length:60},(c,o)=>a(F,{children:["Filter option ",o+1]},o))})})},Ar=["Default","Width","CappedAtViewport","HeaderBodyFooter"];var f,w,u;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    open: false
  },
  parameters: {
    docs: {
      description: {
        story: "Opened from a button. The close button, Escape and a backdrop click all close it through \`onClose\`."
      }
    }
  },
  render: () => <Sheet />
}`,...(u=(w=t.parameters)==null?void 0:w.docs)==null?void 0:u.source}}};var x,g,y;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    open: false,
    width: 420
  },
  parameters: {
    docs: {
      description: {
        story: "\`width={420}\` from the right: the filter panel's shape."
      }
    }
  },
  render: args => <Sheet width={args.width} />
}`,...(y=(g=i.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var b,C,v;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    open: false,
    width: 1600
  },
  parameters: {
    docs: {
      description: {
        story: "A width wider than the screen stops at the viewport, so the sheet never runs off a narrow window."
      }
    }
  },
  render: args => <Sheet width={args.width} />
}`,...(v=(C=n.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};var B,T,k;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    open: false,
    width: 420
  },
  parameters: {
    docs: {
      description: {
        story: "Long content scrolls in a \`flex: 1\` body between a fixed header and footer, because the paper is a flex column."
      }
    }
  },
  render: args => <Sheet width={args.width} body={<FlexBox direction="column" gap={1}>
          {Array.from({
      length: 60
    }, (_, i) => <Text key={i}>Filter option {i + 1}</Text>)}
        </FlexBox>} />
}`,...(k=(T=s.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};export{n as CappedAtViewport,t as Default,s as HeaderBodyFooter,i as Width,Ar as __namedExportsOrder,kr as default};
