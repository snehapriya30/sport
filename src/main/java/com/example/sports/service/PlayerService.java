package com.example.sports.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.sports.dao.PlayerDAO;
import com.example.sports.entity.Player;

@Service
public class PlayerService {

    private final PlayerDAO dao;

    public PlayerService(PlayerDAO dao) {
        this.dao = dao;
    }
    public Player addPlayer(Player player) {
        return dao.save(player);
    }

    public List<Player> getAllPlayers() {
        return dao.findAll();
    }

    public Player getPlayerById(Long id) {
        return dao.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Player not found"));
    }
    public Player updatePlayer(Long id, Player newPlayer) {

        Player player = getPlayerById(id);

        player.setPlayerName(newPlayer.getPlayerName());
        player.setAge(newPlayer.getAge());
        player.setSportName(newPlayer.getSportName());
        player.setCoachName(newPlayer.getCoachName());
        player.setSkillLevel(newPlayer.getSkillLevel());
        player.setEnrollmentDate(newPlayer.getEnrollmentDate());

        return dao.update(player);
    }
    public String deletePlayer(Long id) {

        getPlayerById(id);

        dao.delete(id);

        return "Player deleted successfully!";
    }
}
