import './design.css';
import './app.css';
import { mountDesign } from '../../runtime/mount';
import { vendorApi } from '../../lib/api/vendor';
import VendorLogic from './logic';
import View from './View';

mountDesign({ logic: VendorLogic, view: View, load: vendorApi.bootstrap });
