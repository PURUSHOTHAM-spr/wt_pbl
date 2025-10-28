import { buildCrudRouter } from './buildCrudRouter';
import { departmentsRepo } from '../storage';

export default buildCrudRouter(departmentsRepo, 'Department');
