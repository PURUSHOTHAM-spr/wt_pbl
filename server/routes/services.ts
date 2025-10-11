import { buildCrudRouter } from './buildCrudRouter';
import { servicesRepo } from '../storage';

export default buildCrudRouter(servicesRepo, 'Service');
