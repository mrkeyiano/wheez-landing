import '../../runtime/fullpage.css';
import './design.css';
import './app.css';
import { mountDesign } from '../../runtime/mount';
import { consumerApi } from '../../lib/api/consumer';
import ConsumerLogic from './logic';
import View from './View';

mountDesign({ logic: ConsumerLogic, view: View, load: consumerApi.bootstrap, props: { stepSeconds: 4 } });
