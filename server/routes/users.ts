import { buildCrudRouter } from './buildCrudRouter';
import { usersRepo } from '../storage';

export default buildCrudRouter(usersRepo, 'User');
