import styled from 'styled-components';
import theme from '@pmc-react-shared/features/GlobalStyle/theme';

export const StyledInputPhone = styled.input`
  font-size: var(--typesize-default);
  height: 48px;
  width: 410px;
  border: 1px solid var(--color--text-primary);
  border-radius: var(--corners-semiround-sm);
  @media screen and ${theme.breakpoints.mobile} {
    width: 100%;
  }
  .error {
    border: 1px solid var(--color--alert-error);
  }
  .success {
    border: 1px solid var(--color--alert-success);
  }
`;

export const StyledInputPhoneContainer = styled.div`
  .iti__flag {
    width: 21px;
    height: 15px;

    &.iti__af {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-af')});
    }
    &.iti__al {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-al')});
    }
    &.iti__dz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-dz')});
    }
    &.iti__as {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-as')});
    }
    &.iti__ad {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ad')});
    }
    &.iti__ao {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ao')});
    }
    &.iti__ai {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ai')});
    }
    &.iti__ag {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ag')});
    }
    &.iti__ar {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ar')});
    }
    &.iti__am {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-am')});
    }
    &.iti__aw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-aw')});
    }
    &.iti__ac {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sh')});
    }
    &.iti__au {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-au')});
    }
    &.iti__at {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-at')});
    }
    &.iti__az {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-az')});
    }
    &.iti__bs {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bs')});
    }
    &.iti__bh {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bh')});
    }
    &.iti__bd {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bd')});
    }
    &.iti__bb {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bb')});
    }
    &.iti__by {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-by')});
    }
    &.iti__be {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-be')});
    }
    &.iti__bz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bz')});
    }
    &.iti__bj {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bj')});
    }
    &.iti__bm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bm')});
    }
    &.iti__bt {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bt')});
    }
    &.iti__bo {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bo')});
    }
    &.iti__ba {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ba')});
    }
    &.iti__bw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bw')});
    }
    &.iti__br {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-br')});
    }
    &.iti__io {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-io')});
    }
    &.iti__vg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-vg')});
    }
    &.iti__bn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bn')});
    }
    &.iti__bg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bg')});
    }
    &.iti__bf {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bf')});
    }
    &.iti__bi {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bi')});
    }
    &.iti__kh {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-kh')});
    }
    &.iti__cm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cm')});
    }
    &.iti__ca {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ca')});
    }
    &.iti__cv {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cv')});
    }
    &.iti__bq {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-nl')});
    }
    &.iti__ky {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ky')});
    }
    &.iti__cf {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cf')});
    }
    &.iti__td {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-td')});
    }
    &.iti__cl {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cl')});
    }
    &.iti__cn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cn')});
    }
    &.iti__cx {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cx')});
    }
    &.iti__cc {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cc')});
    }
    &.iti__co {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-co')});
    }
    &.iti__km {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-km')});
    }
    &.iti__cd {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cd')});
    }
    &.iti__cg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cg')});
    }
    &.iti__ck {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ck')});
    }
    &.iti__cr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cr')});
    }
    &.iti__ci {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ci')});
    }
    &.iti__hr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-hr')});
    }
    &.iti__cu {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cu')});
    }
    &.iti__cw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cw')});
    }
    &.iti__cy {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cy')});
    }
    &.iti__cz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-cz')});
    }
    &.iti__dk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-dk')});
    }
    &.iti__dj {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-dj')});
    }
    &.iti__dm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-dm')});
    }
    &.iti__do {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-do')});
    }
    &.iti__ec {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ec')});
    }
    &.iti__eg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-eg')});
    }
    &.iti__sv {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sv')});
    }
    &.iti__gq {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gq')});
    }
    &.iti__er {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-er')});
    }
    &.iti__ee {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ee')});
    }
    &.iti__sz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sz')});
    }
    &.iti__et {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-et')});
    }
    &.iti__fk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fk')});
    }
    &.iti__fo {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fo')});
    }
    &.iti__fj {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fj')});
    }
    &.iti__fi {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fi')});
    }
    &.iti__fr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fr')});
    }
    &.iti__gf {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gf')});
    }
    &.iti__pf {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pf')});
    }
    &.iti__ga {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ga')});
    }
    &.iti__gm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gm')});
    }
    &.iti__ge {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ge')});
    }
    &.iti__de {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-de')});
    }
    &.iti__gh {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gh')});
    }
    &.iti__gi {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gi')});
    }
    &.iti__gr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gr')});
    }
    &.iti__gl {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gl')});
    }
    &.iti__gd {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gd')});
    }
    &.iti__gp {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gp')});
    }
    &.iti__gu {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gu')});
    }
    &.iti__gt {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gt')});
    }
    &.iti__gg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gg')});
    }
    &.iti__gn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gn')});
    }
    &.iti__gw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gw')});
    }
    &.iti__gy {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gy')});
    }
    &.iti__ht {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ht')});
    }
    &.iti__hn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-hn')});
    }
    &.iti__hk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-hk')});
    }
    &.iti__hu {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-hu')});
    }
    &.iti__is {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-is')});
    }
    &.iti__in {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-in')});
    }
    &.iti__id {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-id')});
    }
    &.iti__ir {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ir')});
    }
    &.iti__iq {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-iq')});
    }
    &.iti__ie {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ie')});
    }
    &.iti__im {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-im')});
    }
    &.iti__il {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-il')});
    }
    &.iti__it {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-it')});
    }
    &.iti__jm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-jm')});
    }
    &.iti__jp {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-jp')});
    }
    &.iti__je {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-je')});
    }
    &.iti__jo {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-jo')});
    }
    &.iti__kz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-kz')});
    }
    &.iti__ke {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ke')});
    }
    &.iti__ki {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ki')});
    }
    &.iti__xk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-xk')});
    }
    &.iti__kw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-kw')});
    }
    &.iti__kg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-kg')});
    }
    &.iti__la {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-la')});
    }
    &.iti__lv {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-lv')});
    }
    &.iti__lb {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-lb')});
    }
    &.iti__ls {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ls')});
    }
    &.iti__lr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-lr')});
    }
    &.iti__ly {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ly')});
    }
    &.iti__li {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-li')});
    }
    &.iti__lt {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-lt')});
    }
    &.iti__lu {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-lu')});
    }
    &.iti__mo {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mo')});
    }
    &.iti__mk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mk')});
    }
    &.iti__mg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mg')});
    }
    &.iti__mw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mw')});
    }
    &.iti__my {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-my')});
    }
    &.iti__mv {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mv')});
    }
    &.iti__ml {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ml')});
    }
    &.iti__mt {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mt')});
    }
    &.iti__mh {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mh')});
    }
    &.iti__mq {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mq')});
    }
    &.iti__mr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mr')});
    }
    &.iti__mu {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mu')});
    }
    &.iti__yt {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-yt')});
    }
    &.iti__mx {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mx')});
    }
    &.iti__fm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fm')});
    }
    &.iti__md {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-md')});
    }
    &.iti__mc {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mc')});
    }
    &.iti__mn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mn')});
    }
    &.iti__me {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-me')});
    }
    &.iti__ms {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ms')});
    }
    &.iti__ma {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ma')});
    }
    &.iti__mz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mz')});
    }
    &.iti__mm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mm')});
    }
    &.iti__na {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-na')});
    }
    &.iti__nr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-nr')});
    }
    &.iti__np {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-np')});
    }
    &.iti__nl {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-nl')});
    }
    &.iti__nc {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-nc')});
    }
    &.iti__nz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-nz')});
    }
    &.iti__ni {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ni')});
    }
    &.iti__ne {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ne')});
    }
    &.iti__ng {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ng')});
    }
    &.iti__nu {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-nu')});
    }
    &.iti__nf {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-nf')});
    }
    &.iti__kp {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-kp')});
    }
    &.iti__mp {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-mp')});
    }
    &.iti__no {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-no')});
    }
    &.iti__om {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-om')});
    }
    &.iti__pk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pk')});
    }
    &.iti__pw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pw')});
    }
    &.iti__ps {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ps')});
    }
    &.iti__pa {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pa')});
    }
    &.iti__pg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pg')});
    }
    &.iti__py {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-py')});
    }
    &.iti__pe {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pe')});
    }
    &.iti__ph {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ph')});
    }
    &.iti__pl {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pl')});
    }
    &.iti__pt {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pt')});
    }
    &.iti__pr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pr')});
    }
    &.iti__qa {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-qa')});
    }
    &.iti__re {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fr')});
    }
    &.iti__ro {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ro')});
    }
    &.iti__ru {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ru')});
    }
    &.iti__rw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-rw')});
    }
    &.iti__bl {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-bl')});
    }
    &.iti__sh {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sh')});
    }
    &.iti__kn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-kn')});
    }
    &.iti__lc {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-lc')});
    }
    &.iti__mf {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fr')});
    }
    &.iti__pm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-pm')});
    }
    &.iti__vc {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-vc')});
    }
    &.iti__ws {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ws')});
    }
    &.iti__sm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sm')});
    }
    &.iti__st {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-st')});
    }
    &.iti__sa {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sa')});
    }
    &.iti__sn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sn')});
    }
    &.iti__rs {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-rs')});
    }
    &.iti__sc {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sc')});
    }
    &.iti__sl {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sl')});
    }
    &.iti__sg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sg')});
    }
    &.iti__sx {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sx')});
    }
    &.iti__sk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sk')});
    }
    &.iti__si {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-si')});
    }
    &.iti__sb {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sb')});
    }
    &.iti__so {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-so')});
    }
    &.iti__za {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-za')});
    }
    &.iti__kr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-kr')});
    }
    &.iti__ss {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ss')});
    }
    &.iti__es {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-es')});
    }
    &.iti__lk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-lk')});
    }
    &.iti__sd {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sd')});
    }
    &.iti__sr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sr')});
    }
    &.iti__sj {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-no')});
    }
    &.iti__se {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-se')});
    }
    &.iti__ch {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ch')});
    }
    &.iti__sy {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-sy')});
    }
    &.iti__tw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tw')});
    }
    &.iti__tj {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tj')});
    }
    &.iti__tz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tz')});
    }
    &.iti__th {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-th')});
    }
    &.iti__tl {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tl')});
    }
    &.iti__tg {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tg')});
    }
    &.iti__tk {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tk')});
    }
    &.iti__to {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-to')});
    }
    &.iti__tt {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tt')});
    }
    &.iti__tn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tn')});
    }
    &.iti__tr {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tr')});
    }
    &.iti__tm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tm')});
    }
    &.iti__tc {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tc')});
    }
    &.iti__tv {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-tv')});
    }
    &.iti__vi {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-vi')});
    }
    &.iti__ug {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ug')});
    }
    &.iti__ua {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ua')});
    }
    &.iti__ae {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ae')});
    }
    &.iti__gb {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-gb')});
    }
    &.iti__us {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-us')});
    }
    &.iti__uy {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-uy')});
    }
    &.iti__uz {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-uz')});
    }
    &.iti__vu {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-vu')});
    }
    &.iti__va {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-va')});
    }
    &.iti__ve {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ve')});
    }
    &.iti__vn {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-vn')});
    }
    &.iti__wf {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-fr')});
    }
    &.iti__eh {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ma')});
    }
    &.iti__ye {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ye')});
    }
    &.iti__zm {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-zm')});
    }
    &.iti__zw {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-zw')});
    }
    &.iti__ax {
      background: url(${theme.chunks.getStaticPath('/images/sprite-flags.svg#icon-flag-ax')});
    }
  }
`;

export const StyledErrorCode = styled.div`
  padding: var(--spacing-5) 0;
`;
