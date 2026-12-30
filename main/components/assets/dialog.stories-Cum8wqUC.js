import{d as j,w as W,o as z,B as P,g as p,p as n,b as R,n as k,t as B,f as g,C as U,D as G,T as J,k as C,E as Q,m as f}from"./vue.esm-bundler-DVoz-rLG.js";import{_ as T}from"./DsButton-DYKxMjGQ.js";import{m as v,i as X}from"./error-tooltip-hQJke-2_.js";import"./DsIcon-C3x7LW03.js";import"./pdf-render.util-P7DRlDqo.js";import"./_commonjsHelpers-Bx2EM-6T.js";import"./DsLabel-CYtuSUCF.js";const Y=["a[href]","area[href]","button","input","select","textarea","iframe","[tabindex]",'[contenteditable=""]','[contenteditable="true"]'].join(",");function Z(e){return e.disabled||e.tabIndex<0||e instanceof HTMLInputElement&&e.type==="hidden"?!1:e.getClientRects().length>0&&getComputedStyle(e).visibility!=="hidden"}function E(e){return Array.from(e.querySelectorAll(Y)).filter(Z)}function _(e){let c=null,u=[];const d=o=>{const a=document.createElement("div");return a.tabIndex=0,a.setAttribute("aria-hidden","true"),a.className="ds-focus-trap-anchor",a.addEventListener("focus",()=>{var i;const s=E(e);(i=o?s[s.length-1]:s[0])==null||i.focus()}),a};return{activate(){var s;c=document.activeElement instanceof HTMLElement?document.activeElement:null;const o=d(!0),a=d(!1);e.before(o),e.after(a),u=[o,a],(s=E(e)[0])==null||s.focus()},deactivate(){u.forEach(o=>o.remove()),u=[],c&&document.contains(c)&&c.focus(),c=null}}}const ee={class:"dialog-wrapper"},ae={class:"dialog-header-section"},ne={class:"dialog-header-row"},te={class:"dialog-header-title"},oe={class:"dialog-content"},re={class:"dialog-actions"};let le=0;const D=j({inheritAttrs:!1,__name:"DsDialog",props:{isOpen:{type:Boolean,default:!1},header:{default:"Header"},content:{default:"Content"},propClass:{default:"Warning"},confirmText:{default:"確認封存"},confirmIcon:{default:"Trash-Del"},showCancel:{type:Boolean,default:!0},cancelText:{default:"取消並關閉"},loading:{type:Boolean,default:!1}},emits:["cancel","confirm"],setup(e,{emit:c}){const u=e,d=c,o=C(!1),a=C(!1),s=C(null);let i,r=null;const m=`dialog-${++le}`;function w(l){l.key==="Escape"&&(X(l)||u.isOpen&&v.isTopmost(m)&&(l.preventDefault(),d("cancel")))}return W(()=>u.isOpen,l=>{l?(i&&clearTimeout(i),o.value=!0,a.value=!1,v.register(m)):o.value&&(v.unregister(m),a.value=!0,i=setTimeout(()=>{o.value=!1,a.value=!1},250))},{immediate:!0}),W(s,l=>{l?(r=_(l),Q(()=>r==null?void 0:r.activate())):(r==null||r.deactivate(),r=null)}),z(()=>document.addEventListener("keydown",w)),P(()=>{document.removeEventListener("keydown",w),i&&clearTimeout(i),v.unregister(m),r==null||r.deactivate()}),(l,t)=>(f(),p(J,{to:"body"},[n("span",G({class:"ds-dialog"},l.$attrs),[o.value?(f(),R("div",{key:0,class:k(["dialog-overlay",{"dialog-overlay--leaving":a.value}]),onClick:t[3]||(t[3]=U(()=>{},["stop"]))},[n("div",{class:k(["dialog-backdrop",{"dialog-backdrop--leaving":a.value}])},null,2),n("div",{ref_key:"cardEl",ref:s,class:k(["dialog-card",{"dialog-card--leaving":a.value}]),role:"dialog","aria-modal":"true"},[n("div",ee,[n("div",ae,[n("div",ne,[t[4]||(t[4]=n("span",{class:"dialog-header-icon"},[n("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none"},[n("circle",{cx:"12",cy:"12",r:"10",stroke:"currentColor","stroke-width":"1.5"}),n("path",{d:"M12 8.5v1.5",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round"}),n("path",{d:"M12 12.5v4",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round"})])],-1)),n("span",te,B(e.header),1)]),t[5]||(t[5]=n("div",{class:"dialog-divider"},null,-1))]),n("div",oe,B(e.content),1),n("div",re,[e.showCancel?(f(),p(T,{key:0,variant:"elevated",text:e.cancelText,"full-width":!0,style:{flex:"1"},onBtnClick:t[0]||(t[0]=O=>d("cancel"))},null,8,["text"])):g("",!0),e.propClass==="Warning"?(f(),p(T,{key:1,text:e.confirmText,variant:"filled",color:"danger","left-icon":e.confirmIcon,"full-width":!0,loading:e.loading,style:{flex:"1"},onBtnClick:t[1]||(t[1]=O=>d("confirm"))},null,8,["text","left-icon","loading"])):g("",!0),e.propClass==="Normal"?(f(),p(T,{key:2,text:e.confirmText,variant:"filled",color:"primary","full-width":!0,loading:e.loading,style:{flex:"1"},onBtnClick:t[2]||(t[2]=O=>d("confirm"))},null,8,["text","loading"])):g("",!0)])])],2)],2)):g("",!0)],16)]))}});D.__docgenInfo={exportName:"default",displayName:"DsDialog",description:"",tags:{},props:[{name:"isOpen",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"header",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Header'"}},{name:"content",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Content'"}},{name:"propClass",required:!1,type:{name:"union",elements:[{name:'"Warning"'},{name:'"Normal"'}]},defaultValue:{func:!1,value:"'Warning'"}},{name:"confirmText",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'確認封存'"}},{name:"confirmIcon",description:"Warning 確認鈕的左側圖示；非刪除的確認傳 '' 拿掉圖示（仍保留紅色）",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Trash-Del'"}},{name:"showCancel",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"true"}},{name:"cancelText",description:"取消（次要）按鈕文字",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'取消並關閉'"}},{name:"loading",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],events:[{name:"cancel"},{name:"confirm"}],sourceFiles:["/home/runner/work/mendesky-ds-vue/mendesky-ds-vue/src/components/dialog/DsDialog.vue"]};const pe={title:"浮層元件/Dialog",id:"dialog",component:D,decorators:[()=>({template:'<div class="dialog-story"><story /></div>'})],tags:["autodocs"],argTypes:{isOpen:{control:"boolean",description:"控制 dialog 顯示 / 隱藏",table:{defaultValue:{summary:"false"}}},header:{control:"text",description:"Dialog 標題文字",table:{defaultValue:{summary:"Header"}}},content:{control:"text",description:"Dialog 內文說明",table:{defaultValue:{summary:"Content"}}},propClass:{control:"select",options:["Warning","Normal"],description:"樣式語意：Warning 紅色確認鍵 / Normal 藍色確認鍵",table:{defaultValue:{summary:"Warning"}}},confirmText:{control:"text",description:"確認按鈕文字",table:{defaultValue:{summary:"確認封存"}}},onCancel:{action:"cancel"},onConfirm:{action:"confirm"}}},y={args:{isOpen:!1,header:"刪除聯絡窗口資料",content:"此動作無法復原，請確認是否刪除該位聯絡窗口資料",propClass:"Warning",confirmText:"確認刪除"}},x={args:{isOpen:!0,header:"刪除聯絡窗口資料",content:"此動作無法復原，請確認是否刪除該位聯絡窗口資料",propClass:"Warning",confirmText:"確認刪除"}},h={args:{isOpen:!0,header:"放棄設定？",content:"目前填寫的內容尚未儲存，放棄後將不會保留。",propClass:"Normal",confirmText:"放棄"}},b={render:()=>({template:`
      <div style="padding:24px;">
        <button
          @click="open = !open"
          style="padding:8px 16px;background:#1976d2;color:#fff;border:none;border-radius:6px;cursor:pointer;">
          {{ open ? '關閉 Dialog' : '開啟 Dialog' }}
        </button>
        <DsDialog
          :isOpen="open"
          header="永久刪除無法回復"
          content="此操作將永久刪除此則備註，無法撤回，是否繼續？"
          propClass="Warning"
          confirmText="確認刪除"
          @cancel="open = false"
          @confirm="open = false">
        </DsDialog>
      </div>
    `,setup:()=>({open:C(!1)}),components:{DsDialog:D}})};var V,N,I;y.parameters={...y.parameters,docs:{...(V=y.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    isOpen: false,
    header: '刪除聯絡窗口資料',
    content: '此動作無法復原，請確認是否刪除該位聯絡窗口資料',
    propClass: 'Warning',
    confirmText: '確認刪除'
  }
}`,...(I=(N=y.parameters)==null?void 0:N.docs)==null?void 0:I.source}}};var q,S,A;x.parameters={...x.parameters,docs:{...(q=x.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    header: '刪除聯絡窗口資料',
    content: '此動作無法復原，請確認是否刪除該位聯絡窗口資料',
    propClass: 'Warning',
    confirmText: '確認刪除'
  }
}`,...(A=(S=x.parameters)==null?void 0:S.docs)==null?void 0:A.source}}};var L,M,$;h.parameters={...h.parameters,docs:{...(L=h.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    header: '放棄設定？',
    content: '目前填寫的內容尚未儲存，放棄後將不會保留。',
    propClass: 'Normal',
    confirmText: '放棄'
  }
}`,...($=(M=h.parameters)==null?void 0:M.docs)==null?void 0:$.source}}};var H,F,K;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div style="padding:24px;">
        <button
          @click="open = !open"
          style="padding:8px 16px;background:#1976d2;color:#fff;border:none;border-radius:6px;cursor:pointer;">
          {{ open ? '關閉 Dialog' : '開啟 Dialog' }}
        </button>
        <DsDialog
          :isOpen="open"
          header="永久刪除無法回復"
          content="此操作將永久刪除此則備註，無法撤回，是否繼續？"
          propClass="Warning"
          confirmText="確認刪除"
          @cancel="open = false"
          @confirm="open = false">
        </DsDialog>
      </div>
    \`,
    setup: () => ({
      open: ref(false)
    }),
    components: {
      DsDialog
    }
  })
}`,...(K=(F=b.parameters)==null?void 0:F.docs)==null?void 0:K.source}}};const ge=["WarningClosed","WarningOpen","NormalOpen","Interactive"];export{b as Interactive,h as NormalOpen,y as WarningClosed,x as WarningOpen,ge as __namedExportsOrder,pe as default};
