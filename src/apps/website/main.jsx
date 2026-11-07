import '../../runtime/fullpage.css';
import './design.css';
import { mountDesign } from '../../runtime/mount';
import { websiteApi } from '../../lib/api/website';
import WebsiteLogic from './logic';
import View from './View';
import { mountCompletion } from './CompletePage';

// /vendor/complete/{token} is a standalone page for one vendor to finish their details.
const m = window.location.pathname.match(/^\/vendor\/complete\/([^/]+)\/?$/);
if (m) mountCompletion(m[1]);
else mountDesign({ logic: WebsiteLogic, view: View, load: websiteApi.bootstrap });
