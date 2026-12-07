import{r as c,b,a as t}from"./iframe-03VLG_Rg.js";import{I as z}from"./IconButton-DXWcReoP.js";import{m as B,D}from"./UserProfileContent-DwkPbgsA.js";import{P as I}from"./_IconPopover-CNwAMa2l.js";import"./preload-helper-Dp1pzeXC.js";import"./IconButton-DMWTM9Au.js";import"./clsx-B-dksMZM.js";import"./styled-ri-HvmIu.js";import"./extendSxProp-B5ASPSgK.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DOnODDda.js";import"./TransitionGroupContext-BTISXi-7.js";import"./Button-DltQhtfN.js";import"./MapToggleButtonPresentational-BcosjKZq.js";import"./Remove-DP9oXhxC.js";import"./createSvgIcon-BVQvZ-ug.js";import"./SvgIcon-DtCzZ72L.js";import"./Paper-HcWyL9xb.js";import"./Box-CtVdMl0o.js";import"./XIcon-BS1SgDFS.js";import"./Stack-CuLklK39.js";import"./styled-Dz1RwuTs.js";import"./createStyled-C44oruMS.js";import"./useThemeProps-CZSzWHDW.js";import"./Typography-mr3VnuX0.js";import"./Box-Dw5K-ouC.js";import"./Container-BYu4xJ_v.js";import"./FlexBox-CmkMneTT.js";import"./Brand-DZIbDsne.js";import"./LinkButton-BXmcA1FH.js";import"./AppInfoRow-D7tG9nWG.js";import"./InfoIcon-LnJs48H6.js";import"./Text-DNhFq1X9.js";import"./AppSettings-CYhQrSkJ.js";import"./CogIcon-ccKH5cZ3.js";import"./Badge-DkSCErJx.js";import"./Badge-BoLuTwlT.js";import"./useSlotProps-Bv6v-i_Y.js";import"./resolveComponentProps-C5R7PzBs.js";import"./Chip-GqJKLtSn.js";import"./Chip-DAmuoYI3.js";import"./Divider-5-nyqJAF.js";import"./Divider-DaJNk7jK.js";import"./dividerClasses-B8n7Wk5u.js";import"./ThemeSwitchRow-CoORBD42.js";import"./Skeleton-rvKt_fj2.js";import"./Skeleton-ZMNyS4Wt.js";import"./TextField-DU0o-6Yl.js";import"./useFormControl-DFMV26_0.js";import"./FormControl-BXxjuKxf.js";import"./Modal-CMx5ox7b.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./index-9gEDTA0K.js";import"./index-BvjDeEcP.js";import"./utils-D0JlyUUA.js";import"./Popover-DKsgLPTL.js";import"./ListContext-DSTfMLfC.js";import"./useControlled-DxODkcdE.js";import"./FormHelperText-DMb__S4R.js";import"./MenuItem-DFlc4zzg.js";import"./ExpandMoreIcon-DbLUmMPV.js";import"./ListItem-BrVUfxI4.js";import"./Toolbar-BgWZWpdT.js";import"./Close-DiFcxPt5.js";import"./Popper-C1HKLk2L.js";import"./FormControlLabel-CnrBwSjJ.js";import"./Edit-B36anx_8.js";import"./SvgIcon-NMXUfgSS.js";import"./TableRow-CapUuiXo.js";import"./TableCell-Dkm_dz70.js";import"./TreeView-BSTUHLOo.js";import"./useThemeProps-BPPSY1SD.js";import"./index-DXho7q2L.js";import"./Collapse-vPAuuoOL.js";import"./Dialog-BPRMNO_0.js";import"./DialogContent-Co66wqtR.js";import"./Alert-DKwKn9hQ.js";import"./useSlot-Dmt-acI2.js";import"./LinearProgress-D7_U6Egc.js";import"./LinearProgress-Dt0whObK.js";import"./Spinner-1pVu83lm.js";import"./CircularProgress-ByRUgN6K.js";import"./TextField-BPc5_Xa8.js";import"./FormControl-BB33NwLP.js";import"./FormHelperText-DG5d0Xwq.js";import"./LabeledSwitch-CEnZ7_jz.js";import"./Switch-BELrmvZO.js";import"./Switch-Ck-ZUe3l.js";import"./RadioGroup-gXEFJjDf.js";import"./ToggleButton-DRgLmiXS.js";import"./ToggleButton-BFaxPpbC.js";import"./ToggleButtonGroup-CbFxadEO.js";import"./MenuItem-y7M3l5c4.js";import"./Tabs-D7b7hM8G.js";import"./AccordionSummary-C7ll5TCJ.js";import"./Paper-BKRP_d9_.js";import"./ErrorFallback-CS41tSt5.js";import"./ErrorFallbackText-Bv4Sq3SP.js";import"./ErrorFallbackWrapper-4KJJkmnx.js";const{fn:l,userEvent:h,within:R}=__STORYBOOK_MODULE_TEST__,Tr={title:"Inputs/Search/MiniSearchBox",component:B,tags:["autodocs"],args:{onSearch:l(),onTogglePopOver:l()}},e={args:{placeholder:"Search"},play:async({canvasElement:n})=>{const r=R(n);await h.type(r.getByRole("searchbox"),"River Nile"),await h.click(r.getByRole("button",{name:"search"}))}},i={args:{placeholder:"Search"},render:n=>{const[r,T]=c.useState(null),[a,m]=c.useState(!1),s=p=>{T(p.currentTarget),m(!0)},x=()=>{m(p=>!p)};return b("div",{children:[t(B,{...n,onTogglePopOver:s,endIcon:t(z,{size:"small","aria-label":"toggle pop over",onClick:s,children:t(D,{rotation:a?180:void 0,fontSize:"inherit"})})}),t(I,{id:"search-popover",open:a,anchorEl:r,anchorOrigin:{vertical:"bottom",horizontal:"left"},transformOrigin:{vertical:-10,horizontal:214},width:254,onClose:x,children:"Pop over content goes here"})]})}},o={args:{placeholder:"Loading",loading:!0}},xr=["Demo","WithDownArrow","Loading"];var g,d,v;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    placeholder: "Search"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("searchbox"), "River Nile");
    await userEvent.click(canvas.getByRole("button", {
      name: "search"
    }));
  }
}`,...(v=(d=e.parameters)==null?void 0:d.docs)==null?void 0:v.source}}};var u,w,P;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    placeholder: "Search"
  },
  render: args => {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [showPopOver, setShowPopOver] = useState(false);
    const openPopUp = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
      setShowPopOver(true);
    };
    const togglePopUp = () => {
      setShowPopOver(show => !show);
    };
    return <div>
        <MiniSearchBox {...args} onTogglePopOver={openPopUp} endIcon={<IconButton size="small" aria-label="toggle pop over" onClick={openPopUp}>
              <DownArrowIcon rotation={showPopOver ? 180 : undefined} fontSize="inherit" />
            </IconButton>} />
        <PopOver id="search-popover" open={showPopOver} anchorEl={anchorEl} anchorOrigin={{
        vertical: "bottom",
        horizontal: "left"
      }} transformOrigin={{
        vertical: -10,
        horizontal: 214
      }} width={254} onClose={togglePopUp}>
          Pop over content goes here
        </PopOver>
      </div>;
  }
}`,...(P=(w=i.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};var S,O,E,f,y;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    placeholder: "Loading",
    loading: true
  }
}`,...(E=(O=o.parameters)==null?void 0:O.docs)==null?void 0:E.source},description:{story:"For asynchronous events, display a loader to inform the user that an action\nis in progress. To implement this, simply set the `loading` prop to `true`.",...(y=(f=o.parameters)==null?void 0:f.docs)==null?void 0:y.description}}};export{e as Demo,o as Loading,i as WithDownArrow,xr as __namedExportsOrder,Tr as default};
