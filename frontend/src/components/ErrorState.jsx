import { motion } from 'framer-motion';

const ErrorState = ({ message, onRetry }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-xl mx-auto mt-10"
    >
      <div className="rounded-2xl border border-cinema-red/30 bg-cinema-red/5 p-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full
          bg-cinema-red/10 border border-cinema-red/20 mb-5 mx-auto">
          <svg className="w-7 h-7 text-cinema-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>

        <h3 className="font-display text-lg text-cinema-text mb-2">Couldn't Find That Movie</h3>
        <p className="font-body text-cinema-dim text-sm leading-relaxed mb-6">{message}</p>

        <motion.button
          onClick={onRetry}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-6 py-2.5 rounded-xl border border-cinema-red/40 text-cinema-red
            font-body text-sm font-medium hover:bg-cinema-red/10 transition-colors"
        >
          Try Again
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ErrorState;
