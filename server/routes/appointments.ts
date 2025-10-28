import { buildCrudRouter } from './buildCrudRouter';
import { appointmentsRepo } from '../storage';

export default buildCrudRouter(appointmentsRepo, 'Appointment');
