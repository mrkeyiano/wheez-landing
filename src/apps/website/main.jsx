import '../../runtime/fullpage.css';
import './design.css';
import { mountDesign } from '../../runtime/mount';
import { websiteApi } from '../../lib/api/website';
import WebsiteLogic from './logic';
import View from './View';

mountDesign({ logic: WebsiteLogic, view: View, load: websiteApi.bootstrap });
