import { buildCrudRouter } from './buildCrudRouter';
import { doctorsRepo } from '../storage';

export default buildCrudRouter(doctorsRepo, 'Doctor');
