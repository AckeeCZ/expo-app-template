import { required } from '../general';

describe('required validator', () => {
    it('accepts a non-empty string', () => {
        expect(required.safeParse('hello').success).toBe(true);
    });

    it('rejects an empty string with the required error key', () => {
        const result = required.safeParse('');
        expect(result.success).toBe(false);
        if (!result.success) {
            expect(result.error.issues[0].message).toBe('form.error.required');
        }
    });

    it('rejects undefined with the required error key', () => {
        const result = required.safeParse(undefined);
        expect(result.success).toBe(false);
        if (!result.success) {
            expect(result.error.issues[0].message).toBe('form.error.required');
        }
    });
});
