import { buildCrudRouter } from './buildCrudRouter';
import { contactsRepo } from '../storage';

export default buildCrudRouter(contactsRepo, 'ContactSubmission');
