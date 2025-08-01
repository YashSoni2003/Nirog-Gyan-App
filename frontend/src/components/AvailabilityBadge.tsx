// type Props = {
//   status: 'Available Today' | 'Fully Booked' | 'On Leave'
// }

// const AvailabilityBadge = ({ status }: Props) => {
//   const colors = {
//     'Available Today': 'bg-green-100 text-green-700',
//     'Fully Booked': 'bg-red-100 text-red-700',
//     'On Leave': 'bg-yellow-100 text-yellow-700',
//   }

//   return (
//     <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[status]}`}>
//       {status}
//     </span>
//   )
// }

// export default AvailabilityBadge
type Props = {
  status: 'Available Today' | 'Fully Booked' | 'On Leave';
};

const AvailabilityBadge = ({ status }: Props) => {
  const styles = {
    'Available Today': {
      classes: 'bg-green-100 text-green-700',
      icon: '✅',
    },
    'Fully Booked': {
      classes: 'bg-red-100 text-red-700',
      icon: '❌',
    },
    'On Leave': {
      classes: 'bg-yellow-100 text-yellow-700',
      icon: '⏸️',
    },
  };

  const { classes, icon } = styles[status];

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${classes}`}
      aria-label={`Status: ${status}`}
    >
      <span>{icon}</span>
      <span>{status}</span>
    </span>
  );
};

export default AvailabilityBadge;

