
package com.example.sports.dao;

import java.util.List;
import java.util.Optional;

import com.example.sports.entity.Player;

public interface PlayerDAO {

    Player save(Player player);

    List<Player> findAll();

    Optional<Player> findById(Long id);

    Player update(Player player);

    void delete(Long id);
}
