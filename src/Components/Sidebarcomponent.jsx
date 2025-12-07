import PropTypes from 'prop-types';

const Sidebar = ({ specialties, onSelectSpecialty }) => {
  return (
    <div className="w-1/4 p-4 bg-gray-100">
      <h2 className="text-lg font-bold mb-4">Specialties</h2>
      <ul>
        {specialties.map((specialty, index) => (
          <li
            key={index}
            onClick={() => onSelectSpecialty(specialty)}
            className="p-2 cursor-pointer hover:bg-gray-200 rounded"
          >
            {specialty}
          </li>
        ))}
      </ul>
    </div>
  );
};

Sidebar.propTypes = {
  specialties: PropTypes.arrayOf(PropTypes.string).isRequired,
  onSelectSpecialty: PropTypes.func.isRequired,
};

export default Sidebar;