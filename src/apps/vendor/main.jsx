import './design.css';
import './app.css';
import { mountDesign } from '../../runtime/mount';
import { vendorApi } from '../../lib/api/vendor';
import VendorLogic from './logic';
import View from './View';

// The design's <title> (vendor/index.html is shared build config, so it is set here).
document.title = 'Wheez for Stores · Vendor app';

mountDesign({ logic: VendorLogic, view: View, load: vendorApi.bootstrap });
