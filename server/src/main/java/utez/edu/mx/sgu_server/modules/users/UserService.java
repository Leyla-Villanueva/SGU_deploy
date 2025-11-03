package utez.edu.mx.sgu_server.modules.users;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import utez.edu.mx.sgu_server.utils.ApiResponse;

import java.util.Optional;

@Service
@Transactional
public class UserService {
    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public ResponseEntity<ApiResponse> save(UserBean user) {
        if (repository.findByEmail(user.getEmail()).isPresent()) {
            return new ResponseEntity<>(
                    new ApiResponse(HttpStatus.BAD_REQUEST, true, "El correo ya está registrado"),
                    HttpStatus.BAD_REQUEST
            );
        }
        repository.save(user);
        return new ResponseEntity<>(
                new ApiResponse(user, HttpStatus.CREATED),
                HttpStatus.CREATED
        );
    }

    @Transactional
    public ResponseEntity<ApiResponse> update(UserBean user) {
        if (user.getId() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(HttpStatus.BAD_REQUEST,  true, "El ID del usuario es requerido para actualizar."));
        }

        Optional<UserBean> existing = repository.findById(user.getId());

        if (existing.isEmpty()) {
            return new ResponseEntity<>(
                    new ApiResponse(HttpStatus.NOT_FOUND, true, "Usuario no encontrado"),
                    HttpStatus.NOT_FOUND
            );
        }

        UserBean userX = existing.get();

        if (!user.getEmail().equals(userX.getEmail())) {
            if (repository.existsByEmail(user.getEmail())) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(new ApiResponse(HttpStatus.CONFLICT,true, "Usuario con este email ya existe"));
            }
        }

        userX.setFirstName(user.getFirstName());
        userX.setSecondName(user.getSecondName());
        userX.setLastName1(user.getLastName1());
        userX.setLastName2(user.getLastName2());
        userX.setEmail(user.getEmail());
        userX.setPhoneNumber(user.getPhoneNumber());
        repository.save(userX);

        return new ResponseEntity<>(
                new ApiResponse(existing, HttpStatus.OK),
                HttpStatus.OK
        );
    }

    @Transactional
    public ResponseEntity<ApiResponse> delete(Long id) {
        Optional<UserBean> existing = repository.findById(id);
        if (existing.isEmpty()) {
            return new ResponseEntity<>(
                    new ApiResponse(HttpStatus.NOT_FOUND, true, "Usuario no encontrado"),
                    HttpStatus.NOT_FOUND
            );
        }
        repository.deleteById(id);
        return new ResponseEntity<>(
                new ApiResponse(HttpStatus.OK, false, "Usuario eliminado correctamente"),
                HttpStatus.OK
        );
    }

   @Transactional(readOnly = true)
public ResponseEntity<ApiResponse> findAll() {
    try {
        var users = repository.findAll();
        return new ResponseEntity<>(
                new ApiResponse(users, HttpStatus.OK),
                HttpStatus.OK
        );
    } catch (Exception e) {
        // Puedes registrar el error en logs
        System.err.println("Error al obtener la lista de usuarios: " + e.getMessage());
        e.printStackTrace();

        // Retornar una respuesta con el error
        return new ResponseEntity<>(
                new ApiResponse("Error al obtener la lista de usuarios", HttpStatus.INTERNAL_SERVER_ERROR),
                HttpStatus.INTERNAL_SERVER_ERROR
        );
    }
}

    @Transactional
    public ResponseEntity<ApiResponse> findById(Long id) {
        Optional<UserBean> user = repository.findById(id);
        if (user.isEmpty()) {
            return new ResponseEntity<>(
                    new ApiResponse(HttpStatus.NOT_FOUND, true, "Usuario no encontrado"),
                    HttpStatus.NOT_FOUND
            );
        }
        return new ResponseEntity<>(
                new ApiResponse(user, HttpStatus.OK),
                HttpStatus.OK
        );
    }
}
