import { buildCrudRouter } from './buildCrudRouter';
import { faqsRepo } from '../storage';

export default buildCrudRouter(faqsRepo, 'Faq');
