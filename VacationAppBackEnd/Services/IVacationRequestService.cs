using VacationAppBackEnd.DTOs;
using VacationAppBackEnd.Models;

namespace VacationAppBackEnd.Services
{
    public interface IVacationRequestService
    {
        Task<List<VacationRequest>> GetAllAsync();
        Task<VacationRequest?> GetByIdAsync(int id);
        Task<VacationRequestResponseDTO> CreateAsync(VacationRequestCreateDTO dto);
        Task<VacationRequest?> UpdateAsync(int id, UpdateVacationRequestDTO dto);
        Task<bool> DeleteAsync(int id);
        Task<VacationRequest?> ApproveAsync(int id, int supervisorId);
        Task<VacationRequest?> RejectAsync(int id, int supervisorId);
        Task<List<VacationRequestResponseDTO>> GetPendingVacationsAsync(int supervisorId);

    }
}
