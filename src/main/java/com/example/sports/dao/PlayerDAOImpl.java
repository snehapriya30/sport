
package com.example.sports.dao;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.example.sports.entity.Player;
import com.example.sports.repository.PlayerRepository;

@Repository
public class PlayerDAOImpl implements PlayerDAO {

    private final PlayerRepository repository;

    public PlayerDAOImpl(PlayerRepository repository) {
        this.repository = repository;
    }

    @Override
    public Player save(Player player) {
        return repository.save(player);
    }

    @Override
    public List<Player> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<Player> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Player update(Player player) {
        return repository.save(player);
    }

    @Override
    public void delete(Long id) {
        repository.deleteById(id);
    }
}
