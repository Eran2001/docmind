import { z } from "zod";

/* For any form check without its own words, in place of Zod's technical ones. */
z.config({ customError: () => "Check this field" });
