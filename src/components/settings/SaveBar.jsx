import { motion, AnimatePresence } from 'framer-motion';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

export default function SaveBar({ isDirty, isSaving, onSave, onDiscard }) {
  return (
    <AnimatePresence>
      {isDirty && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-6 px-6 py-4 bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/10 w-[90%] max-w-2xl"
        >
          <div className="text-white text-sm font-medium">
            You have unsaved changes
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onDiscard}
              disabled={isSaving}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors disabled:opacity-50"
            >
              Discard
            </button>
            <button
              onClick={onSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-gray-900 bg-white hover:bg-gray-100 rounded-xl transition-colors disabled:opacity-50 shadow-sm"
            >
              {isSaving ? <AiOutlineLoading3Quarters className="animate-spin" /> : null}
              Save Changes
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
